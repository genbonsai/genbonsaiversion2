import { Button } from "@/components/ui/button";
import { ChevronRight, Instagram } from "lucide-react";
import { useState, useEffect } from "react";

/**
 * Gen Bonsai Landing Page
 * Design Philosophy: Japanese Zen Minimalism
 * - Serene, spacious layout with generous whitespace
 * - Earthy color palette: Moss Green (#8A9A5B), Cream (#F5F5DC), Deep Gray (#3C3C3C)
 * - Typography: Noto Serif TC for headings, Noto Sans TC for body
 * - Smooth animations and subtle interactions
 */

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav
        className={`fixed w-full top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-sm shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-serif font-bold text-accent">
            元盆栽
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#philosophy" className="hover:text-accent transition">
              品牌理念
            </a>
            <a href="#featured" className="hover:text-accent transition">
              精選盆栽
            </a>
            <a href="#stories" className="hover:text-accent transition">
              故事分享
            </a>
            <a href="#contact" className="hover:text-accent transition">
              聯絡我們
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663577805563/GxVvZdbju2g2BSdJDMxiUS/hero-bonsai-ij8YUazjyYhZuRxRKsP2y2.webp')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/40" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center max-w-2xl mx-auto px-4 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4" style={{ color: "#77a611" }}>
            元盆栽
          </h1>
          <h2 className="text-2xl md:text-3xl font-serif mb-8 font-normal" style={{ color: "#e6e6e6" }}>
            尋找屬於你的那一棵寧靜
          </h2>
          <p className="text-lg mb-10 leading-relaxed" style={{ color: "#c2eb2d" }}>
            在元盆栽，我們相信每一棵植物都有它的故事。
            <br />
            承襲傳統工藝，結合現代審美，為你帶來生命的藝術。
          </p>
          <Button
            className="bg-accent hover:bg-accent/90 text-white px-8 py-6 text-lg rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105"
            onClick={() => {
              document
                .getElementById("featured")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            探索盆栽系列 <ChevronRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Brand Philosophy Section */}
      <section
        id="philosophy"
        className="py-20 md:py-32 bg-white relative overflow-hidden"
      >
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Image */}
            <div className="relative animate-fade-in-left">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663577805563/GxVvZdbju2g2BSdJDMxiUS/hands-pruning-ZY8iHEsg3ZeaWWU4w36M48.webp"
                alt="Hands pruning bonsai"
                className="w-full h-auto rounded-lg shadow-lg object-cover"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/10 rounded-full blur-3xl" />
            </div>

            {/* Right Content */}
            <div className="animate-fade-in-right">
              <h3 className="text-4xl font-serif font-bold text-foreground mb-6">
                從一粒種子到一片風景
              </h3>
              <div className="w-12 h-1 bg-accent mb-6" />
              <p className="text-lg text-foreground/80 leading-relaxed mb-6">
                在元盆栽，我們相信每一棵植物都有它的故事。我們承襲傳統工藝，結合現代審美，親手培育每一盆獨一無二的生命藝術品。
              </p>
              <p className="text-lg text-foreground/80 leading-relaxed mb-8">
                這不僅是裝飾，更是一場心靈的修行。每一次澆水、修剪、照料，都是與自然對話的過程。我們邀請你加入這個寧靜的旅程。
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-accent text-xl mt-1">✓</span>
                  <span className="text-foreground">傳統工藝與現代設計的完美融合</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent text-xl mt-1">✓</span>
                  <span className="text-foreground">每盆盆栽都經過精心培育與挑選</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent text-xl mt-1">✓</span>
                  <span className="text-foreground">提供專業的養護指南與長期支持</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Bonsai Section */}
      <section
        id="featured"
        className="py-20 md:py-32 bg-background relative"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-serif font-bold text-foreground mb-4">
              本週精選
            </h3>
            <div className="w-12 h-1 bg-accent mx-auto" />
            <p className="text-lg text-foreground/70 mt-6">
              每週精心挑選的盆栽藝術品
            </p>
          </div>

          {/* Bonsai Cards Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 - Maple */}
            <div className="group animate-fade-in-up">
              <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105">
                <div className="aspect-square overflow-hidden bg-gray-100">
                  <img
                    src="https://d2xsxph8kpxj0f.cloudfront.net/310519663577805563/GxVvZdbju2g2BSdJDMxiUS/featured-bonsai-1-HSc8pVbZoxSStjU3E87gtv.webp"
                    alt="Maple Bonsai"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-serif font-bold text-foreground mb-2">
                    紅楓 | Momiji
                  </h4>
                  <p className="text-foreground/70 text-sm mb-4">
                    秋日風情，紅葉似火，象徵生命的熱烈與轉變。
                  </p>
                  <button className="text-accent font-medium text-sm hover:text-accent/80 transition flex items-center gap-2">
                    查看詳情 <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Card 2 - Juniper */}
            <div className="group animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105">
                <div className="aspect-square overflow-hidden bg-gray-100">
                  <img
                    src="https://d2xsxph8kpxj0f.cloudfront.net/310519663577805563/GxVvZdbju2g2BSdJDMxiUS/featured-bonsai-2-MfwHW6JaMf4pa8dEvqt92H.webp"
                    alt="Juniper Bonsai"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-serif font-bold text-foreground mb-2">
                    真柏 | Shimpaku
                  </h4>
                  <p className="text-foreground/70 text-sm mb-4">
                    細膩的藍綠色葉片，經典的盆栽形態，象徵堅毅與永恆。
                  </p>
                  <button className="text-accent font-medium text-sm hover:text-accent/80 transition flex items-center gap-2">
                    查看詳情 <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Card 3 - Pine */}
            <div className="group animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105">
                <div className="aspect-square overflow-hidden bg-gray-100">
                  <div className="w-full h-full bg-gradient-to-br from-accent/10 to-accent/5 flex items-center justify-center">
                    <span className="text-foreground/40 text-center">
                      <p className="font-serif text-2xl font-bold">黑松</p>
                      <p className="text-sm mt-2">即將推出</p>
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-serif font-bold text-foreground mb-2">
                    黑松 | Kuro-matsu
                  </h4>
                  <p className="text-foreground/70 text-sm mb-4">
                    姿態蒼勁，象徵堅毅與力量，是盆栽藝術的經典之作。
                  </p>
                  <button className="text-accent/50 font-medium text-sm cursor-default flex items-center gap-2">
                    敬請期待 <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Stories Section */}
      <section
        id="stories"
        className="py-20 md:py-32 bg-white relative overflow-hidden"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-serif font-bold text-foreground mb-4">
              他們與盆栽的故事
            </h3>
            <div className="w-12 h-1 bg-accent mx-auto" />
            <p className="text-lg text-foreground/70 mt-6">
              來自世界各地的盆栽愛好者分享他們的故事
            </p>
          </div>

          {/* Instagram Feed Carousel */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="aspect-square bg-gradient-to-br from-accent/5 to-accent/10 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer group"
              >
                <div className="w-full h-full flex items-center justify-center relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="text-center z-10">
                    <Instagram className="w-12 h-12 text-accent/40 mx-auto mb-2" />
                    <p className="text-foreground/40 text-sm font-medium">
                      @gen.bonsai
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-foreground/70 mb-6">
              在 Instagram 上追蹤我們，看更多盆栽的故事
            </p>
            <a
              href="https://www.instagram.com/gen.bonsai"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-accent hover:bg-accent/90 text-white px-8 py-6 text-lg rounded-lg transition-all duration-300 hover:shadow-lg">
                <Instagram className="mr-2 w-5 h-5" />
                追蹤 @gen.bonsai
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-accent/5 to-accent/10 relative overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 text-center relative z-10">
          <h3 className="text-4xl font-serif font-bold text-foreground mb-6">
            準備好開始你的盆栽之旅了嗎？
          </h3>
          <p className="text-lg text-foreground/70 mb-10 max-w-2xl mx-auto">
            選擇一棵適合你的盆栽，讓它成為你生活中的寧靜陪伴。
          </p>
          <Button className="bg-accent hover:bg-accent/90 text-white px-10 py-7 text-lg rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105">
            瀏覽完整系列
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-foreground text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div>
              <h4 className="text-2xl font-serif font-bold mb-4">元盆栽</h4>
              <p className="text-white/70 leading-relaxed">
                為你的空間，注入生命力。
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h5 className="font-semibold text-lg mb-4">網站導覽</h5>
              <ul className="space-y-2 text-white/70">
                <li>
                  <a href="#" className="hover:text-white transition">
                    首頁
                  </a>
                </li>
                <li>
                  <a href="#featured" className="hover:text-white transition">
                    盆栽系列
                  </a>
                </li>
                <li>
                  <a href="#philosophy" className="hover:text-white transition">
                    關於我們
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition">
                    聯絡我們
                  </a>
                </li>
              </ul>
            </div>

            {/* Social & Contact */}
            <div>
              <h5 className="font-semibold text-lg mb-4">保持聯繫</h5>
              <div className="flex items-center gap-4 mb-6">
                <a
                  href="https://www.instagram.com/gen.bonsai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
              <p className="text-white/70">gen.bonsai@gmail.com</p>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/10 pt-8">
            <p className="text-center text-white/50 text-sm">
              © 2026 Gen Bonsai. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Animations */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
        }

        .animate-fade-in-left {
          animation: fadeInLeft 0.8s ease-out;
        }

        .animate-fade-in-right {
          animation: fadeInRight 0.8s ease-out;
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
}
