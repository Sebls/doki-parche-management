"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import {
  Calendar,
  MapPin,
  Users,
  DollarSign,
  FileText,
  Car,
  Utensils,
  Shield,
  Upload,
  Star,
  Heart,
  Sun,
  Music,
} from "lucide-react"

export default function DokiParcheBooking() {
  const [attendees, setAttendees] = useState([""])
  const [needsParking, setNeedsParking] = useState(false)
  const [needsVegetarian, setNeedsVegetarian] = useState(false)

  const addAttendee = () => {
    setAttendees([...attendees, ""])
  }

  const updateAttendee = (index: number, value: string) => {
    const newAttendees = [...attendees]
    newAttendees[index] = value
    setAttendees(newAttendees)
  }

  const removeAttendee = (index: number) => {
    if (attendees.length > 1) {
      setAttendees(attendees.filter((_, i) => i !== index))
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-blue-50 to-red-50">
      {/* Venezuelan Flag Pattern Background */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="h-1/3 bg-yellow-400"></div>
        <div className="h-1/3 bg-blue-600"></div>
        <div className="h-1/3 bg-red-600"></div>
      </div>

      {/* Header */}
      <header className="relative bg-white/90 backdrop-blur-md shadow-lg border-b-4 border-gradient-to-r from-yellow-400 via-blue-600 to-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 via-blue-600 to-red-600 rounded-full flex items-center justify-center shadow-lg">
                  <Star className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                  <Sun className="w-4 h-4 text-red-600" />
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-red-600 to-yellow-500 bg-clip-text text-transparent">
                  Parche con Doki
                </h1>
                <p className="text-lg text-gray-700 font-medium">Mateo Vargas - Experiencias Venezolanas Únicas</p>
                <p className="text-sm text-gray-600 flex items-center gap-1">
                  <Heart className="w-4 h-4 text-red-500" />
                  Conectando corazones venezolanos
                </p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <Badge className="bg-gradient-to-r from-yellow-400 to-red-500 text-white border-0 text-sm px-4 py-2">
                🇻🇪 Pura Vida Venezolana
              </Badge>
              <Badge variant="outline" className="border-blue-600 text-blue-600">
                ¡Reserva tu aventura!
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-yellow-500 via-blue-600 to-red-600 bg-clip-text text-transparent">
              ¡Vamos a Parchar Sabroso! 🎉
            </span>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Completa este formulario para vivir una experiencia única con Doki. Desde arepas hasta aventuras, ¡hagamos
            que sea inolvidable, pana! 🫓✨
          </p>
          <div className="flex justify-center gap-4 mt-6">
            <Badge className="bg-yellow-400 text-yellow-900 border-0">🌟 Experiencias Auténticas</Badge>
            <Badge className="bg-blue-600 text-white border-0">🏔️ Aventuras Épicas</Badge>
            <Badge className="bg-red-500 text-white border-0">❤️ Momentos Únicos</Badge>
          </div>
        </div>

        <form className="space-y-8">
          {/* Información Personal */}
          <Card className="border-l-4 border-l-yellow-400 shadow-xl bg-white/95 backdrop-blur-sm">
            <CardHeader className="bg-gradient-to-r from-yellow-50 to-yellow-100">
              <CardTitle className="flex items-center gap-3 text-xl">
                <div className="p-2 bg-yellow-400 rounded-lg">
                  <Users className="w-6 h-6 text-white" />
                </div>
                Información Personal
              </CardTitle>
              <CardDescription className="text-base">
                Cuéntanos quién eres, pana. ¡Queremos conocerte mejor! 🤝
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name" className="text-base font-medium">
                    Nombre Completo *
                  </Label>
                  <Input
                    id="name"
                    placeholder="Tu nombre completo"
                    required
                    className="mt-2 border-2 border-gray-200 focus:border-yellow-400 transition-colors"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-base font-medium">
                    Email *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="tu@email.com"
                    required
                    className="mt-2 border-2 border-gray-200 focus:border-yellow-400 transition-colors"
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-base font-medium">
                    Teléfono *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+58 412 123 4567"
                    required
                    className="mt-2 border-2 border-gray-200 focus:border-yellow-400 transition-colors"
                  />
                </div>
                <div>
                  <Label htmlFor="emergency" className="text-base font-medium">
                    Contacto de Emergencia
                  </Label>
                  <Input
                    id="emergency"
                    placeholder="Nombre y teléfono de tu pana de confianza"
                    className="mt-2 border-2 border-gray-200 focus:border-blue-400 transition-colors"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Detalles del Evento */}
          <Card className="border-l-4 border-l-blue-600 shadow-xl bg-white/95 backdrop-blur-sm">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100">
              <CardTitle className="flex items-center gap-3 text-xl">
                <div className="p-2 bg-blue-600 rounded-lg">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                Detalles del Parche Venezolano
              </CardTitle>
              <CardDescription className="text-base">
                ¡Cuéntanos qué aventura quieres vivir! Desde El Ávila hasta Los Llanos 🏔️🌾
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              <div>
                <Label htmlFor="activity" className="text-base font-medium">
                  Descripción de la Actividad *
                </Label>
                <Textarea
                  id="activity"
                  placeholder="¿Qué tipo de parche quieres? Ejemplos: Tour gastronómico por Caracas, aventura en El Ávila, experiencia cultural en Coro, parrilla llanera, tour de arepas, etc."
                  className="min-h-[120px] mt-2 border-2 border-gray-200 focus:border-blue-400 transition-colors"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="start-date" className="text-base font-medium">
                    Fecha de Inicio *
                  </Label>
                  <Input
                    id="start-date"
                    type="date"
                    required
                    className="mt-2 border-2 border-gray-200 focus:border-blue-400 transition-colors"
                  />
                </div>
                <div>
                  <Label htmlFor="end-date" className="text-base font-medium">
                    Fecha de Fin
                  </Label>
                  <Input
                    id="end-date"
                    type="date"
                    className="mt-2 border-2 border-gray-200 focus:border-blue-400 transition-colors"
                  />
                </div>
                <div>
                  <Label htmlFor="start-time" className="text-base font-medium">
                    Hora de Inicio
                  </Label>
                  <Input
                    id="start-time"
                    type="time"
                    className="mt-2 border-2 border-gray-200 focus:border-blue-400 transition-colors"
                  />
                </div>
                <div>
                  <Label htmlFor="duration" className="text-base font-medium">
                    Duración Estimada
                  </Label>
                  <Select>
                    <SelectTrigger className="mt-2 border-2 border-gray-200 focus:border-blue-400">
                      <SelectValue placeholder="¿Cuánto tiempo de diversión?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2h">2 horas - Parche express</SelectItem>
                      <SelectItem value="4h">4 horas - Media jornada</SelectItem>
                      <SelectItem value="6h">6 horas - Jornada completa</SelectItem>
                      <SelectItem value="8h">8 horas - Día full</SelectItem>
                      <SelectItem value="full-day">Día completo - ¡A lo grande!</SelectItem>
                      <SelectItem value="weekend">Fin de semana - Aventura total</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="location" className="text-base font-medium">
                  Lugar del Evento *
                </Label>
                <div className="flex gap-3 mt-2">
                  <MapPin className="w-6 h-6 text-blue-600 mt-2 flex-shrink-0" />
                  <Textarea
                    id="location"
                    placeholder="¿Dónde será el parche? Ejemplos: Caracas, Maracaibo, Valencia, Mérida, Margarita, Los Roques, etc. ¡Doki conoce toda Venezuela!"
                    required
                    className="border-2 border-gray-200 focus:border-blue-400 transition-colors"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Asistentes */}
          <Card className="border-l-4 border-l-red-500 shadow-xl bg-white/95 backdrop-blur-sm">
            <CardHeader className="bg-gradient-to-r from-red-50 to-red-100">
              <CardTitle className="flex items-center gap-3 text-xl">
                <div className="p-2 bg-red-500 rounded-lg">
                  <Users className="w-6 h-6 text-white" />
                </div>
                La Cuerda del Parche
              </CardTitle>
              <CardDescription className="text-base">
                ¿Quiénes van a acompañarte en esta aventura? ¡Entre más panas, mejor! 👥
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-6">
              {attendees.map((attendee, index) => (
                <div key={index} className="flex gap-3">
                  <Input
                    placeholder={`Nombre del pana ${index + 1}`}
                    value={attendee}
                    onChange={(e) => updateAttendee(index, e.target.value)}
                    className="border-2 border-gray-200 focus:border-red-400 transition-colors"
                  />
                  {attendees.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeAttendee(index)}
                      className="border-red-300 text-red-600 hover:bg-red-50"
                    >
                      Quitar
                    </Button>
                  )}
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                onClick={addAttendee}
                className="border-red-400 text-red-600 hover:bg-red-50"
              >
                + Agregar otro pana
              </Button>
            </CardContent>
          </Card>

          {/* Cotización */}
          <Card className="border-l-4 border-l-yellow-500 shadow-xl bg-white/95 backdrop-blur-sm">
            <CardHeader className="bg-gradient-to-r from-yellow-50 to-yellow-100">
              <CardTitle className="flex items-center gap-3 text-xl">
                <div className="p-2 bg-yellow-500 rounded-lg">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
                Presupuesto y Cotización
              </CardTitle>
              <CardDescription className="text-base">
                Hablemos de los reales. ¡Doki se adapta a tu bolsillo! 💰
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="budget" className="text-base font-medium">
                    Presupuesto Aproximado (Bs. o USD)
                  </Label>
                  <Input
                    id="budget"
                    type="number"
                    placeholder="0"
                    className="mt-2 border-2 border-gray-200 focus:border-yellow-400 transition-colors"
                  />
                </div>
                <div>
                  <Label htmlFor="payment-method" className="text-base font-medium">
                    Método de Pago Preferido
                  </Label>
                  <Select>
                    <SelectTrigger className="mt-2 border-2 border-gray-200 focus:border-yellow-400">
                      <SelectValue placeholder="¿Cómo prefieres pagar?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cash">Efectivo - Bolívares</SelectItem>
                      <SelectItem value="usd">Efectivo - Dólares</SelectItem>
                      <SelectItem value="transfer">Transferencia Bancaria</SelectItem>
                      <SelectItem value="pago-movil">Pago Móvil</SelectItem>
                      <SelectItem value="zelle">Zelle</SelectItem>
                      <SelectItem value="paypal">PayPal</SelectItem>
                      <SelectItem value="binance">Binance Pay</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="budget-notes" className="text-base font-medium">
                  Notas sobre el Presupuesto
                </Label>
                <Textarea
                  id="budget-notes"
                  placeholder="Detalles sobre qué incluye, si hay descuentos grupales, etc. ¡Doki siempre busca la mejor opción!"
                  className="mt-2 border-2 border-gray-200 focus:border-yellow-400 transition-colors"
                />
              </div>
            </CardContent>
          </Card>

          {/* Servicios Adicionales */}
          <Card className="border-l-4 border-l-blue-500 shadow-xl bg-white/95 backdrop-blur-sm">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100">
              <CardTitle className="text-xl">Servicios Adicionales</CardTitle>
              <CardDescription className="text-base">
                ¿Necesitas algo especial? ¡Doki tiene todo cubierto! ⭐
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                <Checkbox
                  id="parking"
                  checked={needsParking}
                  onCheckedChange={setNeedsParking}
                  className="border-2 border-blue-400"
                />
                <Label htmlFor="parking" className="flex items-center gap-3 text-base">
                  <Car className="w-5 h-5 text-blue-600" />
                  Necesito parqueadero seguro para mi Duster 1.6 2021 Gris
                </Label>
              </div>

              <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                <Checkbox
                  id="vegetarian"
                  checked={needsVegetarian}
                  onCheckedChange={setNeedsVegetarian}
                  className="border-2 border-green-400"
                />
                <Label htmlFor="vegetarian" className="flex items-center gap-3 text-base">
                  <Utensils className="w-5 h-5 text-green-600" />
                  Requiero comida vegetariana certificada (sin carne, pollo o pescado)
                </Label>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                <h4 className="font-medium text-yellow-800 mb-2 flex items-center gap-2">
                  <Music className="w-5 h-5" />
                  Experiencias Culturales Disponibles:
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                  <Badge variant="outline" className="border-yellow-400 text-yellow-700">
                    🎵 Música Llanera
                  </Badge>
                  <Badge variant="outline" className="border-yellow-400 text-yellow-700">
                    🫓 Tour de Arepas
                  </Badge>
                  <Badge variant="outline" className="border-yellow-400 text-yellow-700">
                    🏛️ Historia Colonial
                  </Badge>
                  <Badge variant="outline" className="border-yellow-400 text-yellow-700">
                    🌊 Playas Caribeñas
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Documentos y Archivos */}
          <Card className="border-l-4 border-l-red-600 shadow-xl bg-white/95 backdrop-blur-sm">
            <CardHeader className="bg-gradient-to-r from-red-50 to-red-100">
              <CardTitle className="flex items-center gap-3 text-xl">
                <div className="p-2 bg-red-600 rounded-lg">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                Documentos y Soportes
              </CardTitle>
              <CardDescription className="text-base">
                Adjunta los documentos necesarios. ¡Todo en regla para el parche perfecto! 📋
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8 pt-6">
              {/* Justificante de Parche */}
              <div className="space-y-3">
                <Label className="flex items-center gap-3 text-base font-medium">
                  <Upload className="w-5 h-5 text-blue-600" />
                  Justificante de Parche
                </Label>
                <div className="border-3 border-dashed border-blue-300 rounded-xl p-8 text-center bg-blue-50/50 hover:bg-blue-50 transition-colors">
                  <Input type="file" className="hidden" id="justificante" accept=".pdf,.jpg,.png,.doc,.docx" />
                  <Label htmlFor="justificante" className="cursor-pointer">
                    <div className="space-y-3">
                      <Upload className="w-12 h-12 mx-auto text-blue-400" />
                      <p className="text-base text-blue-700 font-medium">Sube tu justificante de parche</p>
                      <p className="text-sm text-blue-600">PDF, JPG, PNG, DOC hasta 10MB</p>
                    </div>
                  </Label>
                </div>
              </div>

              {/* Seguro de Vida */}
              <div className="space-y-3">
                <Label className="flex items-center gap-3 text-base font-medium">
                  <Shield className="w-5 h-5 text-green-600" />
                  Soporte de Seguro de Vida
                </Label>
                <div className="border-3 border-dashed border-green-300 rounded-xl p-8 text-center bg-green-50/50 hover:bg-green-50 transition-colors">
                  <Input type="file" className="hidden" id="seguro" accept=".pdf,.jpg,.png" />
                  <Label htmlFor="seguro" className="cursor-pointer">
                    <div className="space-y-3">
                      <Shield className="w-12 h-12 mx-auto text-green-400" />
                      <p className="text-base text-green-700 font-medium">Adjunta tu póliza de seguro</p>
                      <p className="text-sm text-green-600">PDF, JPG, PNG hasta 10MB</p>
                    </div>
                  </Label>
                </div>
              </div>

              {/* Certificado Vegetariano */}
              {needsVegetarian && (
                <div className="space-y-3">
                  <Label className="flex items-center gap-3 text-base font-medium">
                    <Utensils className="w-5 h-5 text-green-600" />
                    Certificado de Comida Vegetariana
                  </Label>
                  <div className="border-3 border-dashed border-green-300 rounded-xl p-8 text-center bg-green-50/50 hover:bg-green-50 transition-colors">
                    <Input type="file" className="hidden" id="vegetarian-cert" accept=".pdf,.jpg,.png" />
                    <Label htmlFor="vegetarian-cert" className="cursor-pointer">
                      <div className="space-y-3">
                        <Utensils className="w-12 h-12 mx-auto text-green-400" />
                        <p className="text-base text-green-700 font-medium">Certificado vegetariano</p>
                        <p className="text-sm text-green-600">PDF, JPG, PNG hasta 10MB</p>
                      </div>
                    </Label>
                  </div>
                </div>
              )}

              {/* Otros Documentos */}
              <div className="space-y-3">
                <Label className="flex items-center gap-3 text-base font-medium">
                  <FileText className="w-5 h-5 text-purple-600" />
                  Otros Documentos (Opcional)
                </Label>
                <div className="border-3 border-dashed border-purple-300 rounded-xl p-8 text-center bg-purple-50/50 hover:bg-purple-50 transition-colors">
                  <Input type="file" className="hidden" id="otros" accept="*" multiple />
                  <Label htmlFor="otros" className="cursor-pointer">
                    <div className="space-y-3">
                      <FileText className="w-12 h-12 mx-auto text-purple-400" />
                      <p className="text-base text-purple-700 font-medium">Documentos adicionales</p>
                      <p className="text-sm text-purple-600">Cualquier formato, múltiples archivos</p>
                    </div>
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Información Adicional */}
          <Card className="border-l-4 border-l-yellow-600 shadow-xl bg-white/95 backdrop-blur-sm">
            <CardHeader className="bg-gradient-to-r from-yellow-50 to-yellow-100">
              <CardTitle className="text-xl">Información Adicional</CardTitle>
              <CardDescription className="text-base">
                ¡Cuéntale a Doki todo lo que necesita saber para hacer el parche perfecto! 💫
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-6">
                <div>
                  <Label htmlFor="special-requests" className="text-base font-medium">
                    Solicitudes Especiales
                  </Label>
                  <Textarea
                    id="special-requests"
                    placeholder="Alergias, preferencias musicales, comidas favoritas, lugares que quieres evitar, etc. ¡Doki quiere que todo sea perfecto!"
                    className="min-h-[120px] mt-2 border-2 border-gray-200 focus:border-yellow-400 transition-colors"
                  />
                </div>
                <div>
                  <Label htmlFor="how-heard" className="text-base font-medium">
                    ¿Cómo conociste a Doki?
                  </Label>
                  <Select>
                    <SelectTrigger className="mt-2 border-2 border-gray-200 focus:border-yellow-400">
                      <SelectValue placeholder="¡Queremos saber cómo llegaste aquí!" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="friend">Un pana me recomendó</SelectItem>
                      <SelectItem value="instagram">Instagram</SelectItem>
                      <SelectItem value="tiktok">TikTok</SelectItem>
                      <SelectItem value="whatsapp">WhatsApp</SelectItem>
                      <SelectItem value="google">Búsqueda en Google</SelectItem>
                      <SelectItem value="event">En un parche anterior</SelectItem>
                      <SelectItem value="family">Familia</SelectItem>
                      <SelectItem value="other">Otro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Términos y Condiciones */}
          <Card className="bg-gradient-to-r from-yellow-50 via-blue-50 to-red-50 border-2 border-gray-200">
            <CardContent className="pt-6">
              <div className="flex items-start space-x-3">
                <Checkbox id="terms" required className="mt-1 border-2 border-blue-400" />
                <Label htmlFor="terms" className="text-base leading-relaxed">
                  <span className="font-medium">Acepto los términos y condiciones del servicio.</span> Entiendo que Doki
                  se pondrá en contacto conmigo para confirmar los detalles y proporcionar una cotización final. Los
                  precios pueden variar según la complejidad y duración del parche solicitado. ¡Estoy listo para vivir
                  una experiencia venezolana única! 🇻🇪
                </Label>
              </div>
            </CardContent>
          </Card>

          {/* Botón de Envío */}
          <div className="flex justify-center pt-8">
            <Button
              type="submit"
              size="lg"
              className="bg-gradient-to-r from-yellow-400 via-blue-600 to-red-600 hover:from-yellow-500 hover:via-blue-700 hover:to-red-700 text-white px-12 py-4 text-lg font-bold shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              🇻🇪 ¡Reservar mi Parche Venezolano con Doki! 🎉
            </Button>
          </div>
        </form>

        {/* Footer Info */}
        <div className="mt-16 text-center">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border-2 border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
              <Heart className="w-6 h-6 text-red-500" />
              ¡Doki te contactará pronto!
            </h3>
            <p className="text-base text-gray-700 mb-4">
              Doki se pondrá en contacto contigo en las próximas 24 horas para confirmar tu reserva y planificar el
              parche perfecto. ¡Prepárate para vivir Venezuela como nunca antes! 🌟
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
              <p className="flex items-center gap-2">
                <span>📱 Para consultas urgentes:</span>
                <a href="tel:+584121234567" className="text-blue-600 hover:underline font-medium">
                  +58 412 123 4567
                </a>
              </p>
              <p className="flex items-center gap-2">
                <span>📧 Email:</span>
                <a href="mailto:doki@parchevenezolano.com" className="text-blue-600 hover:underline font-medium">
                  doki@parchevenezolano.com
                </a>
              </p>
            </div>
            <div className="mt-6 flex justify-center gap-2">
              <Badge className="bg-yellow-400 text-yellow-900">🫓 Auténtico</Badge>
              <Badge className="bg-blue-600 text-white">🏔️ Aventurero</Badge>
              <Badge className="bg-red-500 text-white">❤️ Apasionado</Badge>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
