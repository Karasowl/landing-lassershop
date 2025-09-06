import React from "react";
import Link from "next/link";

export default function PoliticaPrivacidad() {
  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col">
      {/* Header con flecha de regreso y navegación */}
      <header className="sticky top-0 z-50 bg-gray-900/95 backdrop-blur shadow-md w-full">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <Link href="/" className="hover:text-yellow-400 transition-colors flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-7 h-7 mr-1">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
              <span className="hidden md:inline">Regresar</span>
            </Link>
            <img src="/img/logo1.png" alt="LasserShop Logo" className="h-20 w-auto ml-4 max-h-20" />
          </div>
          <ul className="flex flex-wrap gap-2 md:gap-8 text-sm md:text-base font-semibold">
            <li><Link href="/" className="hover:text-yellow-400 transition-colors">Inicio</Link></li>
            <li><Link href="/#caracteristicas" className="hover:text-yellow-400 transition-colors">Características</Link></li>
            <li><Link href="/#materiales" className="hover:text-yellow-400 transition-colors">Materiales</Link></li>
            <li><Link href="/#precios" className="hover:text-yellow-400 transition-colors">Cantidades</Link></li>
            <li><Link href="/#imagenes" className="hover:text-yellow-400 transition-colors">Ejemplos</Link></li>
          </ul>
        </div>
      </header>
      {/* Contenido principal */}
      <main className="flex-1 flex items-center justify-center px-2 sm:px-0">
        <div className="max-w-3xl w-full mx-auto bg-gray-800 rounded-xl shadow-2xl p-4 sm:p-8 mt-8 mb-8 animate-fade-in">
          <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-center text-blue-400">Política de Privacidad</h1>
          <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-yellow-400 text-center">LasserShop - Diseño e impresión</h2>
          <p className="mb-4 text-gray-200 text-center text-base sm:text-lg">En LasserShop, valoramos y respetamos tu privacidad. Esta política describe cómo recopilamos, utilizamos y protegemos tu información personal al visitar nuestro sitio web.</p>
          <ol className="list-decimal pl-4 sm:pl-6 mb-4 space-y-4 text-sm sm:text-base">
            <li>
              <strong className="text-blue-300">Información que Recopilamos</strong>
              <ul className="list-disc pl-4 sm:pl-6 text-gray-300">
                <li>Llenas formularios de contacto o solicitud de cotización por whatsapp.</li>
                <li>Te suscribes a nuestro boletín informativo.</li>
                <li>Consulta de nuestros servicios.</li>
              </ul>
              <span className="text-gray-400">La información puede incluir tu nombre, correo electrónico, teléfono y detalles del proyecto.</span>
            </li>
            <li>
              <strong className="text-blue-300">Uso de la Información</strong>
              <ul className="list-disc pl-4 sm:pl-6 text-gray-300">
                <li>Responder a tus consultas o solicitudes.</li>
                <li>Procesar pedidos y brindar soporte al cliente.</li>
                <li>Mejorar nuestros productos, servicios y experiencia en el sitio web.</li>
              </ul>
            </li>
            <li>
              <strong className="text-blue-300">Protección de Datos</strong>
              <p className="text-gray-300">Implementamos medidas de seguridad para proteger tu información contra accesos no autorizados, alteraciones o divulgaciones.</p>
            </li>
            <li>
              <strong className="text-blue-300">Compartir Información</strong>
              <p className="text-gray-300">No compartimos, vendemos ni alquilamos tu información personal a terceros, excepto cuando sea necesario para procesar un servicio solicitado o cumplir con obligaciones legales.</p>
            </li>
            <li>
              <strong className="text-blue-300">Cookies</strong>
              <p className="text-gray-300">Nuestro sitio puede utilizar cookies para mejorar la navegación y personalizar tu experiencia. Puedes desactivar las cookies desde la configuración de tu navegador.</p>
            </li>
            <li>
              <strong className="text-blue-300">Tus Derechos</strong>
              <p className="text-gray-300">Tienes derecho a acceder, corregir o solicitar la eliminación de tus datos personales en cualquier momento. Para ejercer estos derechos, contáctanos a través de nuestro correo electrónico proporcionado en el sitio.</p>
            </li>
            <li>
              <strong className="text-blue-300">Cambios a esta Política</strong>
              <p className="text-gray-300">Nos reservamos el derecho de actualizar esta política de privacidad en cualquier momento. Cualquier cambio será publicado en esta página con la fecha de revisión actualizada.</p>
            </li>
            <li>
              <strong className="text-blue-300">Contacto</strong>
              <p className="text-gray-300">Si tienes preguntas sobre esta política o el manejo de tu información, contáctanos en:</p>
              <ul className="list-disc pl-4 sm:pl-6 text-gray-300">
                <li>Correo: info@lassershop.com</li>
                <li>Teléfono: +598 97433 172</li>
              </ul>
              <p className="mt-2 text-gray-400">Fecha de última actualización: [Fecha actual].</p>
            </li>
          </ol>
        </div>
      </main>
    </div>
  );
}