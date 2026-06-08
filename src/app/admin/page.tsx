import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { Building, Plus, LayoutDashboard, CalendarDays, Settings } from "lucide-react";

export default async function AdminDashboard() {
  const session = await getServerSession();

  if (!session || session.user?.role !== "TENANT_ADMIN") {
    redirect("/");
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 bg-white/5 backdrop-blur-md hidden md:block">
        <div className="p-6">
          <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Administración</h2>
          <nav className="space-y-2">
            <a href="#" className="flex items-center gap-3 px-3 py-2 bg-blue-600/20 text-blue-400 rounded-xl font-medium border border-blue-500/20">
              <LayoutDashboard className="w-5 h-5" />
              Resumen
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:bg-white/5 hover:text-white rounded-xl font-medium transition-colors">
              <Building className="w-5 h-5" />
              Mis Espacios
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:bg-white/5 hover:text-white rounded-xl font-medium transition-colors">
              <CalendarDays className="w-5 h-5" />
              Reservas
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:bg-white/5 hover:text-white rounded-xl font-medium transition-colors">
              <Settings className="w-5 h-5" />
              Configuración
            </a>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Panel de Control</h1>
            <p className="text-gray-400 mt-1">Gestiona los espacios y reservas de tu Coworking.</p>
          </div>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-blue-500 transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_25px_rgba(37,99,235,0.5)]">
            <Plus className="w-5 h-5" />
            Nuevo Espacio
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/5 backdrop-blur-md p-6 rounded-3xl border border-white/10">
            <p className="text-sm font-medium text-gray-400 mb-1">Ingresos (Mes)</p>
            <h3 className="text-3xl font-bold text-white">$4,250.00</h3>
            <p className="text-sm text-green-400 mt-2 font-medium">+12.5% vs mes anterior</p>
          </div>
          <div className="bg-white/5 backdrop-blur-md p-6 rounded-3xl border border-white/10">
            <p className="text-sm font-medium text-gray-400 mb-1">Reservas Activas</p>
            <h3 className="text-3xl font-bold text-white">24</h3>
            <p className="text-sm text-yellow-400 mt-2 font-medium">4 pendientes de pago</p>
          </div>
          <div className="bg-white/5 backdrop-blur-md p-6 rounded-3xl border border-white/10">
            <p className="text-sm font-medium text-gray-400 mb-1">Ocupación Promedio</p>
            <h3 className="text-3xl font-bold text-white">78%</h3>
            <p className="text-sm text-blue-400 mt-2 font-medium">Saludable</p>
          </div>
        </div>

        {/* Recent Bookings Table */}
        <div className="bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 overflow-hidden">
          <div className="px-6 py-5 border-b border-white/10 flex justify-between items-center bg-white/5">
            <h3 className="text-lg font-bold text-white">Últimas Reservas</h3>
          </div>
          <table className="w-full text-left">
            <thead className="bg-black/20 text-gray-400 text-sm">
              <tr>
                <th className="px-6 py-4 font-medium">Cliente</th>
                <th className="px-6 py-4 font-medium">Espacio</th>
                <th className="px-6 py-4 font-medium">Fecha</th>
                <th className="px-6 py-4 font-medium">Estado</th>
                <th className="px-6 py-4 font-medium">Monto</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <tr className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-medium text-white">Alice Smith</div>
                  <div className="text-sm text-gray-500">alice@company.com</div>
                </td>
                <td className="px-6 py-4 text-gray-300">Sala de Juntas Ejecutiva</td>
                <td className="px-6 py-4 text-gray-300">Oct 15, 2026</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold bg-green-500/20 text-green-400 border border-green-500/30">
                    Confirmado
                  </span>
                </td>
                <td className="px-6 py-4 font-bold text-white">$150.00</td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-medium text-white">Bob Johnson</div>
                  <div className="text-sm text-gray-500">bob@freelance.com</div>
                </td>
                <td className="px-6 py-4 text-gray-300">Escritorio Dedicado</td>
                <td className="px-6 py-4 text-gray-300">Oct 16, 2026</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
                    Pendiente
                  </span>
                </td>
                <td className="px-6 py-4 font-bold text-white">$35.00</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
