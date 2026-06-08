"use client";

import { useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";
import { CheckCircle2, Lock, ShieldCheck } from "lucide-react";
import Link from "next/link";

function CheckoutContent() {
  const searchParams = useSearchParams();
  const spaceId = searchParams.get("spaceId");
  const price = searchParams.get("price") || "0";
  const name = searchParams.get("name") || "Espacio Premium";

  const [status, setStatus] = useState<"idle" | "processing" | "success">("idle");

  const handleSimulatePayment = () => {
    setStatus("processing");
    setTimeout(() => {
      setStatus("success");
    }, 2500);
  };

  if (status === "success") {
    return (
      <div className="max-w-md mx-auto mt-24 bg-white/5 backdrop-blur-xl p-10 rounded-3xl border border-white/10 text-center shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
        <div className="w-20 h-20 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-8 border border-green-500/30 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h2 className="text-3xl font-extrabold text-white mb-3">¡Reserva Confirmada!</h2>
        <p className="text-gray-400 mb-8 leading-relaxed">
          Tu pase para <strong className="text-gray-200">{name}</strong> está listo. Hemos enviado las llaves digitales a tu correo electrónico.
        </p>
        <Link 
          href="/"
          className="bg-blue-600 text-white font-bold px-6 py-4 rounded-xl hover:bg-blue-500 transition-all w-full inline-block shadow-[0_0_20px_rgba(37,99,235,0.4)]"
        >
          Volver a la Base
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto mt-16 grid grid-cols-1 lg:grid-cols-2 gap-16 px-4">
      {/* Resumen del pedido */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-8">Resumen de Inversión</h1>
        <div className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.3)]">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">{name}</h3>
              <p className="text-gray-400 text-sm">Pase de acceso 24 horas</p>
            </div>
            <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">${price}</div>
          </div>
          
          <div className="border-t border-white/10 pt-6 flex justify-between font-bold text-lg text-white">
            <span>Total a facturar</span>
            <span>${price}</span>
          </div>
        </div>

        <div className="mt-8 flex items-center gap-3 text-sm text-gray-500 bg-white/5 p-4 rounded-2xl border border-white/5">
          <ShieldCheck className="w-6 h-6 text-blue-500" />
          <span>Infraestructura financiera simulada para la demo de portfolio. Encriptación nivel bancario.</span>
        </div>
      </div>

      {/* Formulario de Pago Mock */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
          <Lock className="w-6 h-6 text-blue-500" />
          Protocolo de Pago
        </h2>
        
        <div className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.3)] relative overflow-hidden">
          {/* Subtle glow behind form */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-blue-500/20 blur-3xl rounded-full pointer-events-none"></div>

          <div className="space-y-6 relative z-10">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Titular de la tarjeta</label>
              <input type="text" defaultValue="John Doe" className="w-full border border-white/10 rounded-xl px-5 py-3 bg-black/40 text-gray-300 cursor-not-allowed focus:outline-none" readOnly />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Número de tarjeta</label>
              <div className="relative">
                <input type="text" defaultValue="•••• •••• •••• 4242" className="w-full border border-white/10 rounded-xl px-5 py-3 bg-black/40 text-gray-300 cursor-not-allowed focus:outline-none tracking-widest" readOnly />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-1">
                  <div className="w-8 h-5 bg-white/20 rounded"></div>
                  <div className="w-8 h-5 bg-white/20 rounded"></div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Expiración</label>
                <input type="text" defaultValue="12/28" className="w-full border border-white/10 rounded-xl px-5 py-3 bg-black/40 text-gray-300 cursor-not-allowed focus:outline-none tracking-widest" readOnly />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">CVC</label>
                <input type="text" defaultValue="•••" className="w-full border border-white/10 rounded-xl px-5 py-3 bg-black/40 text-gray-300 cursor-not-allowed focus:outline-none tracking-widest" readOnly />
              </div>
            </div>

            <button 
              onClick={handleSimulatePayment}
              disabled={status === "processing"}
              className="w-full mt-8 bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-500 transition-all flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] disabled:opacity-50 disabled:cursor-wait"
            >
              {status === "processing" ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Autorizando Transacción...
                </>
              ) : (
                `Abonar $${price} USD`
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="p-20 text-center text-blue-500 font-bold animate-pulse">Inicializando pasarela encriptada...</div>}>
      <CheckoutContent />
    </Suspense>
  );
}
