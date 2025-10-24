import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">
              {siteConfig.name}
            </h3>
            <p className="text-sm">{siteConfig.description}</p>
          </div>

          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-2 text-sm">
              <p>{siteConfig.location.address}</p>
              <p>
                <a
                  href={`tel:${siteConfig.location.phone}`}
                  className="hover:text-emerald-400"
                >
                  {siteConfig.location.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${siteConfig.location.email}`}
                  className="hover:text-emerald-400"
                >
                  {siteConfig.location.email}
                </a>
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Hours</h3>
            <div className="space-y-2 text-sm">
              <p>{siteConfig.location.hours.weekday}</p>
              <p>{siteConfig.location.hours.weekend}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
