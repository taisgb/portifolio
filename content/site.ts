// Dados de contato e links. Deixe um link vazio ("") para escondê-lo no site.
export const site = {
  name: 'Taís Guimarães',
  url: 'https://www.taisgb.com.br',
  email: 'taisfrontend@gmail.com',
  phone: '+55 71 3190-9887',
  phoneHref: 'tel:+557131909887',
  whatsapp: 'https://wa.me/557131909887',
  linkedin: '', // ex.: 'https://www.linkedin.com/in/seu-perfil'
  github: '', // ex.: 'https://github.com/seu-usuario'
  // Link público do Perfil da Empresa no Google (depois de criado/verificado). Vazio = não entra no schema.
  googleBusinessProfile: '',
  // Imagem padrão de compartilhamento (1200x630) em /public
  ogImage: '/og-default.png',
};

// Monitoramento. Defina no build (ex.: .env.local ou painel da hospedagem). Vazio = desligado.
export const tracking = {
  gaId: process.env.NEXT_PUBLIC_GA_ID || '', // ex.: G-XXXXXXXXXX
  searchConsoleVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || '', // conteúdo da meta google-site-verification
};
