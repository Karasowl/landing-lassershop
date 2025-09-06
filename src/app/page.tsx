'use client';
import { SVGProps, useState } from 'react';

// --- Icon Components ---
// Para mantener el código limpio, definimos los íconos como componentes de React.
// Esto hace que sea más fácil reutilizarlos y entender el JSX principal.

const CheckIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const ZapIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
);

const FactoryIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        <path d="M17 18h1" />
        <path d="M12 18h1" />
        <path d="M7 18h1" />
    </svg>
);

// --- Main Page Component ---
export default function LandingLassershop() {
  const [cantidad, setCantidad] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState(0);
  // Slider coherente con los valores de abajo
  // Cambiamos el slider para que sea continuo y permita seleccionar cualquier cantidad dentro de los rangos de la tabla
  const sliderMin = 10;
  const sliderMax = 10000;
  const [sliderValue, setSliderValue] = useState(10);
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    setSliderValue(value);
    setCantidad(value);
  };
  const calcularPrecio = (cantidad: number) => {
    if (cantidad === 1) return 400;
    if (cantidad >= 2 && cantidad <= 9) return 320;
    if (cantidad >= 10 && cantidad <= 40) return 250;
    if (cantidad >= 50 && cantidad <= 99) return 100;
    if (cantidad >= 100 && cantidad <= 499) return 80;
    if (cantidad >= 500 && cantidad <= 999) return 60;
    if (cantidad >= 1000 && cantidad <= 4999) return 40;
    if (cantidad >= 5000 && cantidad <= 9999) return 30;
    if (cantidad >= 10000) return 20;
    return 400;
  };
  const precioPorUnidad = calcularPrecio(cantidad);
  // REMOVE the second handleSliderChange definition and update all slider onChange references to use this single definition.
  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col w-full max-w-[100vw] overflow-x-hidden">
      {/* --- Navigation Header --- */}
      <nav className="sticky top-0 z-50 bg-gray-900/95 backdrop-blur shadow-md w-full">
        <div className="max-w-6xl mx-auto flex items-center justify-between pl-0 sm:pl-1 pr-2 sm:pr-4 py-2 sm:py-3">
          {/* Logo ajustado para móvil */}
          <div className="flex items-center flex-shrink-0 ml-1 sm:-ml-4">
            <img src="/img/logo1.png" alt="LasserShop Logo" className="h-16 sm:h-20 w-auto max-w-[140px] sm:max-w-none" />
          </div>
          
          {/* Menú de navegación centrado */}
          <ul className="hidden md:flex flex-wrap gap-2 md:gap-8 text-sm md:text-base font-semibold">
            <li><a href="#hero" className="hover:text-yellow-400 transition-colors">Inicio</a></li>
            <li><a href="#caracteristicas" className="hover:text-yellow-400 transition-colors">Características</a></li>
            <li><a href="#materiales" className="hover:text-yellow-400 transition-colors">Materiales</a></li>
            <li><a href="#precios" className="hover:text-yellow-400 transition-colors"> Cantidades</a></li>
            <li><a href="#imagenes" className="hover:text-yellow-400 transition-colors">Ejemplos</a></li>
          </ul>
          
          {/* Botón de Cotizar Ahora en el lado derecho */}
          <div className="flex items-center gap-4">
            <a href="https://wa.me/59897685183" target="_blank" rel="noopener noreferrer" className="hidden md:flex items-center bg-green-500 text-white font-bold py-3 px-5 rounded-lg text-sm hover:bg-green-400 transition-colors duration-300 shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="mr-2" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
              </svg>
              Cotizar Ahora
            </a>
            
            {/* Botón hamburguesa solo en móvil */}
            <button
              className="md:hidden flex items-center px-3 py-2 border rounded text-yellow-400 border-yellow-400 hover:bg-yellow-400 hover:text-gray-900 transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Abrir menú"
            >
              <svg className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
        {/* Menú móvil desplegable */}
        <div
          className={`fixed inset-0 h-full w-full z-50 transition-transform duration-300 ease-in-out ${menuOpen ? 'translate-x-0' : '-translate-x-full'} md:hidden flex flex-col`}
          style={{background: menuOpen ? '#111827' : 'transparent', minHeight: '100vh'}}
        >
          <div className="flex flex-col flex-1 justify-between bg-gray-900 bg-opacity-95 min-h-screen">
            <div>
              <div className="flex justify-between items-center px-4 py-3 border-b border-gray-700">
                <img src="/img/logo1.png" alt="LasserShop Logo" className="h-12 w-auto max-h-12" />
                <button
                  className="text-yellow-400 hover:text-yellow-200"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Cerrar menú"
                >
                  <svg className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <ul className="flex flex-col gap-6 p-6 text-lg font-semibold">
                <li><a href="#hero" className="hover:text-yellow-400 transition-colors" onClick={() => setMenuOpen(false)}>Inicio</a></li>
                <li><a href="#caracteristicas" className="hover:text-yellow-400 transition-colors" onClick={() => setMenuOpen(false)}>Características</a></li>
                <li><a href="#materiales" className="hover:text-yellow-400 transition-colors" onClick={() => setMenuOpen(false)}>Materiales</a></li>
                <li><a href="#precios" className="hover:text-yellow-400 transition-colors" onClick={() => setMenuOpen(false)}>Cantidades</a></li>
                <li><a href="#imagenes" className="hover:text-yellow-400 transition-colors" onClick={() => setMenuOpen(false)}>Ejemplos</a></li>
              </ul>
            </div>
            <div className="p-6">
              <a href="https://wa.me/59897685183" target="_blank" rel="noopener noreferrer" className="w-full block bg-green-500 text-white font-bold py-3 px-8 rounded-lg text-lg text-center hover:bg-green-400 transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="inline-block mr-2" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.67 20.67 18.17 17.17"/><path d="M2.05 21.95l1.64-6.03a9 9 0 1 1 3.89 3.89l-6.03 1.64z"/><path d="M16 8a4 4 0 0 1-8 0"/></svg>
                Cotiza por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </nav>
      {/* --- Hero Section --- */}
      <header 
        id="hero" 
        className="relative text-white text-center py-20 px-4 overflow-hidden min-h-screen bg-gradient-to-r from-blue-900 to-purple-900"
      >
        {/* Background image */}
        <img 
          src="/img/maquinauv.png" 
          alt="Máquina UV" 
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        
        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto">
          <p className="text-yellow-400 font-semibold mb-2">SOLO PARA EMPRESAS Y REVENDEDORES (B2B)</p>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-4">
            Servicio de Grabado Láser Industrial a Gran Escala
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto mb-8">
            Producimos de 50 a más de 5,000 unidades a la velocidad que tu negocio necesita. Con 10 máquinas láser garantizamos entregas a tiempo en metal, vidrio, madera y más.
          </p>
          <a href="https://wa.me/59897685183" target="_blank" rel="noopener noreferrer" className="bg-yellow-500 text-gray-900 font-bold py-3 px-8 rounded-lg text-lg hover:bg-yellow-400 transition-colors duration-300 shadow-lg">
            Cotizar Mi Pedido Ahora
          </a>
        </div>
      </header>
      <main>
        {/* --- Features Section --- */}
        <section id="caracteristicas" className="py-16 bg-gray-800">
            <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div className="p-6">
                    <FactoryIcon className="h-12 w-12 mx-auto mb-4 text-yellow-400"/>
                    <h3 className="text-2xl font-bold mb-2">Corte y Grabado Láser</h3>
                    <p className="text-gray-400">Procesamos desde 50 hasta 5,000 unidades por pedido. Tu volumen nunca es un problema.</p>
                </div>
                <div className="p-6">
                    <ZapIcon className="h-12 w-12 mx-auto mb-4 text-yellow-400"/>
                    <h3 className="text-2xl font-bold mb-2">Tecnología Láser para Cada Superficie</h3>
                    <p className="text-gray-400">10 máquinas trabajando sin parar para cumplir con tus fechas de entrega más exigentes. Grabamos en metal, vidrio, madera, acrílico y más.</p>
                </div>
                <div className="p-6">
                    <CheckIcon className="h-12 w-12 mx-auto mb-4 text-yellow-400"/>
                    <h3 className="text-2xl font-bold mb-2">Calidad Insuperable</h3>
                    <p className="text-gray-400">Grabado láser de alta precisión que refleja la calidad de tu marca y la de tus clientes.</p>
                </div>
                <div className="p-6">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-4 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                    <h3 className="text-2xl font-bold mb-2">Impresión en 3D</h3>
                    <p className="text-gray-400">Prototipos, piezas personalizadas y soluciones a medida en impresión 3D profesional.</p>
                </div>
                <div className="p-6">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-4 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 8h8v8H8z"/></svg>
                    <h3 className="text-2xl font-bold mb-2">Impresión UV</h3>
                    <p className="text-gray-400">Impresión directa sobre rígidos y flexibles con calidad fotográfica y alta durabilidad.</p>
                </div>
                <div className="p-6">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-4 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><rect x="3" y="7" width="18" height="10" rx="2"/><path d="M7 7v10"/></svg>
                    <h3 className="text-2xl font-bold mb-2">Venta de Acrílicos</h3>
                    <p className="text-gray-400">Venta exclusiva de acrílicos en diferentes espesores y colores. <span className="font-bold text-yellow-400">No vendemos otros materiales (plumas, llaveros, etc.), solo acrílico.</span></p>
                </div>
            </div>
        </section>
        {/* --- Materials Section with Tabs --- */}
        <section id="materiales" className="py-20 px-2 sm:px-4 overflow-hidden">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-3">Productos que podemos fabricar y vender</h2>
              <p className="text-lg text-gray-400">Ofrecemos una variedad de productos personalizados para empresas y revendedores. Consulta por acrílicos, llaveros, etiquetas, soportes y más.</p>
            </div>
            {/* Tabs */}
            <div className="flex flex-wrap justify-center mb-8 gap-2">
              {['Acrílicos', 'Llaveros y Accesorios', 'Etiquetas', 'Soportes'].map((tab, idx) => (
                <button
                  key={tab}
                  className={`px-3 py-2 rounded-t-lg font-semibold focus:outline-none transition-colors duration-200 text-sm sm:text-base ${selectedTab === idx ? 'bg-yellow-500 text-gray-900' : 'bg-gray-800 text-white hover:bg-yellow-700'}`}
                  onClick={() => setSelectedTab(idx)}
                >
                  {tab}
                </button>
              ))}
            </div>
            {/* Tab content */}
            <div>
              {selectedTab === 0 && (
                <div className="flex justify-center w-full">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 w-full max-w-5xl mx-auto">
                    <div className="bg-white rounded-2xl overflow-hidden group relative shadow-lg w-full max-w-xs mx-auto h-72 sm:h-80 flex flex-col hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer">
                      <div className="flex-1 flex items-center justify-center p-4">
                        <img src="/img/acrilico.png" alt="Acrílicos" className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"/>
                      </div>
                      <span className="bg-yellow-500 text-white font-bold text-lg py-3 px-4 text-center">Acrílicos</span>
                    </div>
                    <div className="bg-white rounded-2xl overflow-hidden group relative shadow-lg w-full max-w-xs mx-auto h-72 sm:h-80 flex flex-col hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer">
                      <div className="flex-1 flex items-center justify-center p-4">
                        <img src="/img/acrilicoletras.png" alt="Acrílicos Display" className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"/>
                      </div>
                      <span className="bg-yellow-500 text-white font-bold text-lg py-3 px-4 text-center">Displays y Porta Precios</span>
                    </div>
                    <div className="bg-white rounded-2xl overflow-hidden group relative shadow-lg w-full max-w-xs mx-auto h-72 sm:h-80 flex flex-col hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer">
                      <div className="flex-1 flex items-center justify-center p-4">
                        <img src="/img/acrilicotoalla.png" alt="Acrílicos Trofeos" className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"/>
                      </div>
                      <span className="bg-yellow-500 text-white font-bold text-lg py-3 px-4 text-center">Diseños Elegantes</span>
                    </div>
                  </div>
                </div>
              )}
              {selectedTab === 1 && (
                <div className="flex justify-center w-full">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 w-full max-w-5xl mx-auto">
                    <div className="bg-white rounded-2xl overflow-hidden group relative shadow-lg w-full max-w-xs mx-auto h-72 sm:h-80 flex flex-col hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer">
                      <div className="flex-1 flex items-center justify-center p-4">
                        <img src="/img/llaveros.webp" alt="Llaveros" className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"/>
                      </div>
                      <span className="bg-yellow-500 text-white font-bold text-lg py-3 px-4 text-center">Llaveros</span>
                    </div>
                    <div className="bg-white rounded-2xl overflow-hidden group relative shadow-lg w-full max-w-xs mx-auto h-72 sm:h-80 flex flex-col hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer">
                      <div className="flex-1 flex items-center justify-center p-4">
                        <img src="/img/llaveros3.webp" alt="Llaveros Personalizados" className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"/>
                      </div>
                      <span className="bg-yellow-500 text-white font-bold text-lg py-3 px-4 text-center">Llaveros Personalizados</span>
                    </div>
                  </div>
                </div>
              )}
              {selectedTab === 2 && (
                <div className="flex justify-center w-full">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 w-full max-w-5xl mx-auto">
                    <div className="bg-white rounded-2xl overflow-hidden group relative shadow-lg w-full max-w-xs mx-auto h-72 sm:h-80 flex flex-col hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer">
                      <div className="flex-1 flex items-center justify-center p-4">
                        <img src="/img/etiquetas.webp" alt="Etiquetas" className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"/>
                      </div>
                      <span className="bg-yellow-500 text-white font-bold text-lg py-3 px-4 text-center">Etiquetas</span>
                    </div>
                    <div className="bg-white rounded-2xl overflow-hidden group relative shadow-lg w-full max-w-xs mx-auto h-72 sm:h-80 flex flex-col hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer">
                      <div className="flex-1 flex items-center justify-center p-4">
                        <img src="/img/etiquetas1.webp" alt="Etiquetas Adhesivas" className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"/>
                      </div>
                      <span className="bg-yellow-500 text-white font-bold text-lg py-3 px-4 text-center">Etiquetas Adhesivas</span>
                    </div>
                    <div className="bg-white rounded-2xl overflow-hidden group relative shadow-lg w-full max-w-xs mx-auto h-72 sm:h-80 flex flex-col hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer">
                      <div className="flex-1 flex items-center justify-center p-4">
                        <img src="/img/etiquetas2.jpg" alt="Etiquetas Personalizadas" className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"/>
                      </div>
                      <span className="bg-yellow-500 text-white font-bold text-lg py-3 px-4 text-center">Etiquetas Personalizadas</span>
                    </div>
                    <div className="bg-white rounded-2xl overflow-hidden group relative shadow-lg w-full max-w-xs mx-auto h-72 sm:h-80 flex flex-col hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer">
                      <div className="flex-1 flex items-center justify-center p-4">
                        <img src="/img/etiquetas3.jpg" alt="Etiquetas Promocionales" className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"/>
                      </div>
                      <span className="bg-yellow-500 text-white font-bold text-lg py-3 px-4 text-center">Etiquetas Promocionales</span>
                    </div>
                  </div>
                </div>
              )}
              {selectedTab === 3 && (
                <div className="flex justify-center w-full">
                  <div className="w-full max-w-5xl mx-auto flex justify-center">
                    <div className="bg-white rounded-2xl overflow-hidden group relative shadow-lg w-full max-w-xs mx-auto h-72 sm:h-80 flex flex-col hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer">
                      <div className="flex-1 flex items-center justify-center p-4">
                        <img src="/img/soportes.webp" alt="Soportes" className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"/>
                      </div>
                      <span className="bg-yellow-500 text-white font-bold text-lg py-3 px-4 text-center">Soportes</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
        {/* --- Form Section --- */}
        <section id="precios" className="bg-gray-900 py-20 px-2 sm:px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-4xl md:text-5xl font-extrabold text-blue-400 mb-2">Descuento por Cantidades</h2>
              <p className="text-xl text-white font-bold mb-6">Calcula tu precio interactivo</p>
            </div>
            <div className="bg-gray-900 rounded-xl shadow-2xl p-4 sm:p-8 mb-8 flex flex-col items-center">
              <label htmlFor="cantidad-slider" className="block text-lg font-semibold text-white mb-4">Selecciona la cantidad de unidades:</label>
              <div className="relative w-full md:w-2/3 mb-4">
                <input
                  id="cantidad-slider"
                  type="range"
                  min={sliderMin}
                  max={sliderMax}
                  step={1}
                  value={sliderValue}
                  onChange={handleSliderChange}
                  className="w-full accent-blue-400 h-2 rounded-lg appearance-none cursor-pointer transition-all duration-200 bg-gray-700"
                  style={{ background: 'linear-gradient(to right, #60a5fa 0%, #60a5fa ' + ((sliderValue-sliderMin)/(sliderMax-sliderMin))*100 + '%, #374151 ' + ((sliderValue-sliderMin)/(sliderMax-sliderMin))*100 + '%, #374151 100%)', border: 'none' }}
                />
              </div>
              <div className="flex justify-between w-full md:w-2/3 text-xs sm:text-sm text-gray-400 mb-2">
                <span>10</span>
                <span>10,000</span>
              </div>
              <div className="text-center mt-4">
                <span className="text-xl sm:text-2xl font-bold text-yellow-400">{cantidad.toLocaleString()} unidades</span>
                <p className="text-lg sm:text-xl mt-2">Precio por unidad: <span className="font-bold text-blue-300">${precioPorUnidad} + IVA</span></p>
                <p className="text-base sm:text-lg text-gray-400 mt-1">Total: <span className="font-bold text-green-400">${(precioPorUnidad * cantidad).toLocaleString()} + IVA</span></p>
              </div>
            </div>
            {/* Tabla de descuentos por cantidades */}
            <div className="overflow-x-auto mt-8">
              <table className="min-w-full bg-gray-800 rounded-lg shadow-lg text-xs sm:text-base">
                <thead>
                  <tr>
                    <th className="px-2 sm:px-4 py-2 text-yellow-400 text-base sm:text-lg text-center">Cantidad</th>
                    <th className="px-2 sm:px-4 py-2 text-blue-300 text-base sm:text-lg text-center">Precio por unidad</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border-t border-gray-700 px-4 py-2 text-center">1</td>
                    <td className="border-t border-gray-700 px-4 py-2 text-center">$400 + IVA</td>
                  </tr>
                  <tr>
                    <td className="border-t border-gray-700 px-4 py-2 text-center">2 - 9</td>
                    <td className="border-t border-gray-700 px-4 py-2 text-center">$320 + IVA</td>
                  </tr>
                  <tr>
                    <td className="border-t border-gray-700 px-4 py-2 text-center">10 - 40</td>
                    <td className="border-t border-gray-700 px-4 py-2 text-center">$250 + IVA</td>
                  </tr>
                  <tr>
                    <td className="border-t border-gray-700 px-4 py-2 text-center">50 - 99</td>
                    <td className="border-t border-gray-700 px-4 py-2 text-center">$100 + IVA</td>
                  </tr>
                  <tr>
                    <td className="border-t border-gray-700 px-4 py-2 text-center">100 - 499</td>
                    <td className="border-t border-gray-700 px-4 py-2 text-center">$80 + IVA</td>
                  </tr>
                  <tr>
                    <td className="border-t border-gray-700 px-4 py-2 text-center">500 - 999</td>
                    <td className="border-t border-gray-700 px-4 py-2 text-center">$60 + IVA</td>
                  </tr>
                  <tr>
                    <td className="border-t border-gray-700 px-4 py-2 text-center">1000 - 4999</td>
                    <td className="border-t border-gray-700 px-4 py-2 text-center">$40 + IVA</td>
                  </tr>
                  <tr>
                    <td className="border-t border-gray-700 px-4 py-2 text-center">5000 - 9999</td>
                    <td className="border-t border-gray-700 px-4 py-2 text-center">$30 + IVA</td>
                  </tr>
                  <tr>
                    <td className="border-t border-gray-700 px-4 py-2 text-center">10,000 o más</td>
                    <td className="border-t border-gray-700 px-4 py-2 text-center">$20 + IVA</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-center text-white mt-34 text-lg font-semibold">¡Solicita tu cotización personalizada por WhatsApp y recibe atención inmediata!</p>
            <div className="flex justify-center mt-4">
              <section className="b2b-section bg-gradient-to-r from-blue-900 to-blue-600 text-white rounded-xl shadow-lg p-8 mb-8 flex flex-col items-center text-center">
                <h2 className="text-3xl md:text-4xl font-extrabold mb-4 tracking-wide uppercase text-green-300">SOLO PARA EMPRESAS Y REVENDEDORES (B2B)</h2>
                <p className="text-xl md:text-2xl font-semibold mb-4 text-yellow-200">¿Tu proveedor de grabado no llega con los tiempos?</p>
                <p className="text-lg md:text-xl mb-6 max-w-2xl text-center mx-auto">Perder una venta de 5,000 unidades es historia. Con <span className="font-bold text-yellow-400">10 máquinas láser industriales</span>, entregamos calidad y velocidad sin excusas.</p>
                <a href="https://wa.me/59897685183" target="_blank" rel="noopener noreferrer" className="bg-yellow-500 text-gray-900 font-bold py-3 px-8 rounded-lg text-lg hover:bg-yellow-400 transition-colors duration-300 mt-2">
                  Cotizar Mi Pedido Ahora
                </a>
              </section>
            </div>
          </div>
        </section>

        <section id="imagenes" className="py-8 sm:py-12 bg-gray-900 text-white overflow-hidden">
          <div className="max-w-full sm:max-w-5xl mx-auto px-1 sm:px-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8 text-yellow-400">Ejemplos de nuestros trabajos</h2>
            {/* Tabs for services */}
            <div className="flex flex-wrap justify-center mb-6 sm:mb-8 gap-1 sm:gap-2">
              {["Corte y Grabado Láser", "Impresión en 3D", "Impresión UV", "Tecnología Láser para Cada Superficie"].map((tab, idx) => (
                <button
                  key={tab}
                  className={`px-2 sm:px-3 py-1 sm:py-2 rounded-t-lg font-semibold focus:outline-none transition-colors duration-200 text-xs sm:text-sm md:text-base ${selectedTab === idx ? 'bg-yellow-400 text-gray-900' : 'bg-gray-800 text-white hover:bg-yellow-700'}`}
                  onClick={() => setSelectedTab(idx)}
                >
                  {tab}
                </button>
              ))}
            </div>
            {/* Tab content */}
            <div>
              {selectedTab === 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
                  <div className="flex flex-col items-center">
                    <img src="/img/2.png" alt="Vasos personalizados LasserShop" className="rounded-lg shadow-lg mb-3 sm:mb-4 w-full max-w-[260px] sm:max-w-xs h-auto object-contain hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer" />
                    <span className="text-sm text-white"></span>
                  </div>
                  <div className="flex flex-col items-center">
                    <img src="/img/3.png" alt="Botellas grabadas con estilo" className="rounded-lg shadow-lg mb-3 sm:mb-4 w-full max-w-[260px] sm:max-w-xs h-auto object-contain hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer" />
                    <span className="text-sm text-white"></span>
                  </div>
                  <div className="flex flex-col items-center">
                    <img src="/img/5.png" alt="Lapiceras grabadas para regalos corporativos" className="rounded-lg shadow-lg mb-3 sm:mb-4 w-full max-w-[260px] sm:max-w-xs h-auto object-contain hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer" />
                    <span className="text-sm text-white"></span>
                  </div>
                </div>
              )}
              {selectedTab === 1 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
                  <div className="flex flex-col items-center">
                    <img src="/img/ednegro.png" alt="Prototipos 3D" className="rounded-lg shadow-lg mb-3 sm:mb-4 w-full max-w-[260px] sm:max-w-xs h-auto object-contain hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer" />
                    <span className="text-sm text-white"> y piezas 3D</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <img src="/img/impresion3d.png" alt="Pieza personalizada 3D" className="rounded-lg shadow-lg mb-3 sm:mb-4 w-full max-w-[260px] sm:max-w-xs h-auto object-contain hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer" />
                    <span className="text-sm text-white"></span>
                  </div>
                  <div className="flex flex-col items-center">
                    <img src="/img/logosnegros.png" alt="Soluciones a medida 3D" className="rounded-lg shadow-lg mb-3 sm:mb-4 w-full max-w-[260px] sm:max-w-xs h-auto object-contain hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer" />
                    <span className="text-sm text-white"></span>
                  </div>
                </div>
              )}
              {selectedTab === 2 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
                  <div className="flex flex-col items-center">
                    <img src="/img/plumasblancas.png" alt="Impresión UV sobre rígidos" className="rounded-lg shadow-lg mb-3 sm:mb-4 w-full max-w-[260px] sm:max-w-xs h-auto object-contain hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer" />
                    <span className="text-sm text-white"></span>
                  </div>
                  <div className="flex flex-col items-center">
                    <img src="/img/maquinauv.png" alt="Impresión UV sobre flexibles" className="rounded-lg shadow-lg mb-3 sm:mb-4 w-full max-w-[260px] sm:max-w-xs h-auto object-contain hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer" />
                    <span className="text-sm text-white"></span>
                  </div>
                  <div className="flex flex-col items-center">
                    <img src="/img/plumasamarillas2.png" alt="Calidad fotográfica UV" className="rounded-lg shadow-lg mb-3 sm:mb-4 w-full max-w-[260px] sm:max-w-xs h-auto object-contain hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer" />
                    <span className="text-sm text-white"></span>
                  </div>
                </div>
              )}
              {selectedTab === 3 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
                  <div className="flex flex-col items-center">
                    <img src="/img/13.png" alt="Acrílicos de colores" className="rounded-lg shadow-lg mb-3 sm:mb-4 w-full max-w-[260px] sm:max-w-xs h-auto object-contain hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer" />
                    <span className="text-sm text-white"></span>
                  </div>
                  <div className="flex flex-col items-center">
                    <img src="/img/14.png" alt="Llaveros y accesorios" className="rounded-lg shadow-lg mb-3 sm:mb-4 w-full max-w-[260px] sm:max-w-xs h-auto object-contain hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer" />
                    <span className="text-sm text-white"></span>
                  </div>
                  <div className="flex flex-col items-center">
                    <img src="/img/12.png" alt="Etiquetas" className="rounded-lg shadow-lg mb-3 sm:mb-4 w-full max-w-[260px] sm:max-w-xs h-auto object-contain hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer" />
                    <span className="text-sm text-white"></span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      {/* --- Footer --- */}
      <footer className="bg-gray-900 text-center py-8 px-4">
        <p className="text-gray-400">&copy; {new Date().getFullYear()} LasserShop. Todos los derechos reservados.</p>
        <p className="text-gray-500 mt-2">Montevideo, Uruguay | Teléfono: 097 685 183</p>
        <li>
          <a href="/privacidad" className="text-white hover:text-blue-300 transition-colors duration-200">Política de Privacidad</a>
        </li>
      </footer>
    </div>
  );
}