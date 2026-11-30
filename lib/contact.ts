const phoneDisplay = "8884714574";
const phoneHref = "tel:+918884714574";
const whatsappNumber = "918884714574";
const whatsappBaseUrl = `https://wa.me/${whatsappNumber}`;
const whatsappMessage = "Hello ARFA Marketing Agency, I would like to enquire about your services.";

export const contactDetails = {
  phoneDisplay,
  phoneHref,
  whatsappUrl: whatsappBaseUrl,
  whatsappEnquiryUrl: `${whatsappBaseUrl}?text=${encodeURIComponent(whatsappMessage)}`,
  instagramUrl: "https://www.instagram.com/arfa_marketing_agency?jplx=aGRrOGtiY3gwcmFw&utm_source=qr",
};
