import Link from "next/link";
import { Library, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="grid gap-8 md:grid-cols-4">
          
          {/* Brand */}
          <div className="mb-4">
            <Link
              href="/"
              className="flex items-center gap-2 mb-4 cursor-pointer group"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded bg-emerald-600 text-white group-hover:bg-emerald-500 transition-colors">
                <Library size={20} />
              </div>
              <span className="text-xl font-bold text-white">
                Study Lib
              </span>
            </Link>

            <p className="text-sm">
              Empowering study libraries with smart digital tools.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-bold text-white mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="#features"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="#pricing"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-white mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="#"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Mail size={14} />
                support@studylib.in
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} />
                +91 98765 43210
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-xs">
          © {new Date().getFullYear()} Study Lib. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
