import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Location() {
  return (
    <section className="py-16 px-4 bg-emerald-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Visit Us
          </h2>
          <p className="text-lg text-gray-600">
            We're located in the heart of Pleasanton
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-emerald-600" />
                Address
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">{siteConfig.location.address}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-emerald-600" />
                Phone
              </CardTitle>
            </CardHeader>
            <CardContent>
              <a
                href={`tel:${siteConfig.location.phone}`}
                className="text-gray-600 hover:text-emerald-600"
              >
                {siteConfig.location.phone}
              </a>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-emerald-600" />
                Email
              </CardTitle>
            </CardHeader>
            <CardContent>
              <a
                href={`mailto:${siteConfig.location.email}`}
                className="text-gray-600 hover:text-emerald-600"
              >
                {siteConfig.location.email}
              </a>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-emerald-600" />
                Hours
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-1">
              <p className="text-gray-600">{siteConfig.location.hours.weekday}</p>
              <p className="text-gray-600">{siteConfig.location.hours.weekend}</p>
            </CardContent>
          </Card>
        </div>

        {/* Map Embed Placeholder */}
        <div className="mt-8 rounded-lg overflow-hidden shadow-lg h-64 sm:h-96 bg-gray-200 flex items-center justify-center">
          <p className="text-gray-500">
            Map embed placeholder - Add Google Maps iframe here
          </p>
        </div>
      </div>
    </section>
  );
}
