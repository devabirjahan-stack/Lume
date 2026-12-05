import { DM_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

// Two fonts: one for normal text, one for the big headings.
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

// Text that shows up in the browser tab and search results.
export const metadata = {
  title: "lumé. — Considered essentials",
  description:
    "Natural fabrics, made to last. Shop the Spring/Summer '26 collection — free shipping over $75 and 30-day returns.",
};

// Wraps every page in the site.
export default function RootLayout(props) {
  return (
    <html
      lang="en"
      className={dmSans.variable + " " + instrumentSerif.variable}
    >
      <body>{props.children}</body>
    </html>
  );
}
