"use client";

import {
  campaignLocation,
  safeReferrer,
} from "../../lib/campaign";


import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Cookie } from "lucide-react";
import {
  GA_ID,
  CONSENT_KEY,
  trackEvent,
} from "../../lib/analytics";

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};


type Consent = "accepted" | "rejected" | null;

function subscribeConsent(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("drf-consent-change", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("drf-consent-change", callback);
  };
}

function readConsent(): Consent {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === "accepted" || value === "rejected"
      ? value
      : null;
  } catch {
    return null;
  }
}

function serverConsent(): Consent {
  return null;
}

function clientReady() {
  return true;
}

function serverReady() {
  return false;
}

export default function AnalyticsConsent() {
  const pathname = usePathname();

  const choice = useSyncExternalStore(
    subscribeConsent,
    readConsent,
    serverConsent
  );

  const ready = useSyncExternalStore(
    subscribeConsent,
    clientReady,
    serverReady
  );

  const [opened, setOpened] = useState(false);

  useEffect(() => {
    if (!ready || choice !== "accepted") return;

    const w = window as AnalyticsWindow;

    Object.assign(window, { ["ga-disable-" + GA_ID]: false });

    if (!w.gtag) {
      w.dataLayer = w.dataLayer || [];

      w.gtag = function () {
        // eslint-disable-next-line prefer-rest-params
        w.dataLayer?.push(arguments);
      };

      w.gtag("js", new Date());

      w.gtag("config", GA_ID, {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        page_location: campaignLocation(),
        page_referrer: safeReferrer(),
      });

      const script = document.createElement("script");

      script.id = "drf-google-analytics";
      script.async = true;
      script.src =
        "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;

      document.head.appendChild(script);
    }

    w.gtag("event", "page_view", {
      page_location: campaignLocation(),
      page_referrer: safeReferrer(),
    });
  }, [ready, choice, pathname]);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;

      const link = event.target.closest("a");

      if (!link) return;

      try {
        const url = new URL(link.href);

        if (
          (url.hostname === "wa.me" &&
            url.pathname.replace(/\D/g, "") === "5593999783017") ||
          (url.hostname === "api.whatsapp.com" &&
            url.searchParams.get("phone") === "5593999783017")
        ) {
          trackEvent("whatsapp_click");
        }
      } catch {}
    }

    document.addEventListener("click", handleClick);

    return () =>
      document.removeEventListener("click", handleClick);
  }, []);

  function saveConsent(value: "accepted" | "rejected") {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {
      setOpened(false);
      return;
    }

    window.dispatchEvent(new Event("drf-consent-change"));
    setOpened(false);

    if (value === "rejected") {
      Object.assign(window, { ["ga-disable-" + GA_ID]: true });
      const w = window as AnalyticsWindow;

      w.gtag?.("consent", "update", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });

      document.cookie.split(";").forEach((cookie) => {
        const name = cookie.split("=")[0].trim();

        if (name === "_ga" || name.startsWith("_ga_")) {
          document.cookie =
            name + "=; Max-Age=0; path=/";

          document.cookie =
            name + "=; Max-Age=0; path=/; domain=" +
            location.hostname;
        }
      });

      if (w.gtag) window.location.reload();
    }
  }

  if (!ready) return null;

  return (
    <>
      {(choice === null || opened) ? (
        <section
          className="df-cookie-banner"
          aria-label="Preferências de privacidade"
        >
          <div className="df-cookie-label">
            <Cookie size={19} />
            DOUTOR FRANÇAIS · PRIVACIDADE
          </div>

          <h2>Sua privacidade importa.</h2>

          <p>
            Utilizamos cookies opcionais de análise
            para melhorar sua experiência.
            Você pode aceitar ou recusar sem perder
            acesso aos nossos conteúdos.
          </p>

          <Link href="/privacidade/">
            Política de Privacidade
          </Link>

          <div className="df-cookie-actions">
            <button
              type="button"
              onClick={() => saveConsent("rejected")}
            >
              Recusar
            </button>

            <button
              type="button"
              onClick={() => saveConsent("accepted")}
            >
              Aceitar
            </button>
          </div>
        </section>
      ) : (
        <button
          type="button"
          className="df-cookie-settings"
          onClick={() => setOpened(true)}
          aria-label="Alterar preferências de cookies"
        >
          <Cookie size={19} />
        </button>
      )}
    </>
  );
}
