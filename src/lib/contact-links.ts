export function whatsappHref(numero: string, mensaje?: string) {
  let digitos = numero.replace(/\D/g, "");
  // Número local mexicano (10 dígitos) sin código de país: se lo agregamos para el link.
  if (digitos.length === 10) digitos = `52${digitos}`;
  const texto = mensaje ? `?text=${encodeURIComponent(mensaje)}` : "";
  return `https://wa.me/${digitos}${texto}`;
}
