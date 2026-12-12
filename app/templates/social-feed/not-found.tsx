import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";
import { ROUTES } from "./_data";

export default function SocialFeedNotFound() {
  return (
    <TemplateChrome active="home">
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-200 px-4 py-3">
        <h1 className="text-xl font-bold">Page not found</h1>
      </div>
      <div className="px-4 py-20 text-center">
        <Home className="w-12 h-12 text-gray-300 mx-auto mb-3" />
        <p className="text-gray-500 font-medium text-lg">This page does not exist</p>
        <p className="text-gray-400 text-sm mt-1 max-w-xs mx-auto">
          The post, profile, or page you were looking for may have moved.
        </p>
        <Link
          href={ROUTES.home}
          className="mt-6 inline-flex items-center gap-2 px-5 py-2 bg-blue-500 text-white font-bold text-sm rounded-full hover:bg-blue-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </Link>
      </div>
    </TemplateChrome>
  );
}
