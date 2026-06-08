"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import Link from "next/link";
import { Building2 } from "lucide-react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#030712]/60 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-blue-600/20 p-2 rounded-xl group-hover:bg-blue-600/30 transition-colors">
              <Building2 className="w-5 h-5 text-blue-400" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white group-hover:text-gray-200 transition-colors">
              SpaceHub
            </span>
          </Link>
          
          <div className="flex gap-4 items-center">
            {session ? (
              <>
                <span className="text-sm text-gray-400 hidden md:block">
                  Hola, <span className="text-gray-200 font-medium">{session.user.name}</span>
                </span>
                {session.user.role === "TENANT_ADMIN" && (
                  <Link href="/admin" className="text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors px-3 py-2 rounded-lg hover:bg-blue-900/20">
                    Dashboard
                  </Link>
                )}
                <button
                  onClick={() => signOut()}
                  className="bg-white/5 border border-white/10 text-gray-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/10 hover:text-white transition-all"
                >
                  Cerrar Sesión
                </button>
              </>
            ) : (
              <button
                onClick={() => signIn()}
                className="bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-blue-500 transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_25px_rgba(37,99,235,0.5)]"
              >
                Iniciar Sesión
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
