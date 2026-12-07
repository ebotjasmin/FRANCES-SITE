export const whatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";

export function whatsappLink(message: string) {
  const number = whatsappNumber.replace(/\D/g, "");

  if (number.length < 8 || number.length > 15) {
    return null;
  }

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const messages = {
  general:
    "Olá, professor! Vim pelo site Doutor Francês e gostaria de saber mais sobre os cursos de francês.",

  enrollment:
    "Olá, professor! Vim pelo site Doutor Francês e gostaria de realizar minha matrícula. Poderia me informar os horários e valores disponíveis?",

  individual:
    "Olá! Tenho interesse nas aulas individuais de francês. Gostaria de receber mais informações.",

  group:
    "Olá! Tenho interesse nas aulas de francês em grupo. Gostaria de conhecer as próximas turmas.",

  conversation:
    "Olá! Tenho interesse no Clube de Conversação em francês.",

  test:
    "Olá! Gostaria de receber uma orientação sobre meu nível de francês.",

  store:
    "Olá! Vim pela loja do Doutor Francês e gostaria de conhecer os materiais disponíveis.",

  professor:
    "Bonjour, professeur! Conheci seu trabalho pelo site Doutor Francês e gostaria de conversar sobre as aulas.",

  contact:
    "Olá! Vim pelo site Doutor Francês e gostaria de tirar algumas dúvidas.",
};
