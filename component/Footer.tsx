 import Image from "next/image";
import {
  TwitterIcon,
  FacebookIcon,
  InstagramIcon,
  GithubIcon,
} from "./Icons";

const columns = [
  {
    title: "COMPANY",
    links: ["About", "Features", "Works", "Career"],
  },
  {
    title: "HELP",
    links: [
      "Customer Support",
      "Delivery Details",
      "Terms & Conditions",
      "Privacy Policy",
    ],
  },
  {
    title: "FAQ",
    links: [
      "Account",
      "Manage Deliveries",
      "Orders",
      "Payments",
    ],
  },
  {
    title: "RESOURCES",
    links: [
      "Free eBooks",
      "Development Tutorial",
      "How to - Blog",
      "Youtube Playlist",
    ],
  },
];

const socials = [
  { name: "Twitter", Icon: TwitterIcon },
  { name: "Facebook", Icon: FacebookIcon },
  { name: "Instagram", Icon: InstagramIcon },
  { name: "Github", Icon: GithubIcon },
];

const payments = [
  { name: "Visa", image: "/payments/visa.png" },
  { name: "Mastercard", image: "/payments/mastercard.png" },
  { name: "PayPal", image: "/payments/paypal.png" },
  { name: "Apple Pay", image: "/payments/applepay.png" },
  { name: "Google Pay", image: "/payments/googlepay.png" },
];

export default function Footer() {
  return (
    <footer className="bg-[#F0F0F0] pt-28 pb-8">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">

        {/* Footer Main */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-6 lg:grid-cols-6">

          {/* Brand */}
          <div className="col-span-2 md:col-span-2">
            <h2 className="text-3xl font-black tracking-tight text-black">
              SHOP.CO
            </h2>

            <p className="mt-5 max-w-[280px] text-sm leading-7 text-black/60">
              We have clothes that suits your style and which
              you're proud to wear. From women to men.
            </p>

            {/* Social Media */}
            <div className="mt-8 flex items-center gap-3">
              {socials.map(({ name, Icon }) => (
                <a
                  key={name}
                  href="#"
                  aria-label={name}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-black/20 bg-white transition hover:bg-black hover:text-white"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {columns.map((column) => (
            <div key={column.title} className="col-span-1">
              <h3 className="mb-6 text-sm font-bold tracking-wider text-black">
                {column.title}
              </h3>

              <ul className="space-y-4">
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-black/60 transition hover:text-black"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="mt-12 border-t border-black/10" />

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-6 pt-6 md:flex-row">

          <p className="text-center text-sm text-black/60">
            Shop.co © 2000-2026, All Rights Reserved
          </p>

          {/* Payment Methods */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {payments.map((payment) => (
              <div
                key={payment.name}
                className="relative h-12 w-20 shrink-0 sm:h-14 sm:w-24"
              >
                <Image
                  src={payment.image}
                  alt={payment.name}
                  fill
                  sizes="96px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>

        </div>
      </div>
    </footer>
  );
}