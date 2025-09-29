"use client"
import { ArrowRight, Check, Play, Shield, ShoppingCart, Sparkles, Zap } from "lucide-react"
import Image from "next/image"

type ProductDetailsProps = {
  title: string
  description: string
  features: string[]
  image: string
  screenshots: string[]
  video?: string
  techSpecs: {
    frontend: string[]
    backend: string[]
  }
  onContactSales?: () => void
}

const ProductShowcase = ({
  title,
  description,
  features,
  image,
  screenshots,
  video,
  techSpecs,
  onContactSales,
}: ProductDetailsProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-green-50">
      {/* Hero Section - Asymmetrical Layout */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/5 to-green-600/5" />
        <div className="relative container mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Content - Takes 5 columns */}
            <div className="lg:col-span-5 space-y-8">
              <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-green-100 to-green-100 rounded-full text-sm font-medium text-green-700">
                <Sparkles className="w-4 h-4 mr-2" />
                Next-Gen Technology
              </div>

              <div className="space-y-6">
                <h1 className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-900 via-green-900 to-green-900 bg-clip-text text-transparent leading-tight">
                  {title}
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">{description}</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  className="group bg-gradient-to-r from-green-600 to-green-600 text-white px-8 py-4 rounded-2xl flex items-center justify-center hover:shadow-2xl hover:shadow-green-500/25 transition-all duration-300 transform hover:-translate-y-1"
                  onClick={onContactSales}
                >
                  <ShoppingCart className="mr-3 h-5 w-5" />
                  Contact Sales
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
                {video && (
                  <button className="group bg-white text-gray-700 px-8 py-4 rounded-2xl flex items-center justify-center border border-gray-200 hover:shadow-xl transition-all duration-300">
                    <Play className="mr-3 h-5 w-5" />
                    Watch Demo
                  </button>
                )}
              </div>
            </div>

            {/* Image - Takes 7 columns */}
            <div className="lg:col-span-7">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-green-600 to-green-600 rounded-3xl blur-2xl opacity-20" />
                <div className="relative bg-white rounded-3xl p-8 shadow-2xl">
                  <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden">
                    <Image src={image || "/placeholder.svg"} alt={title} fill className="object-cover" priority />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section - Bento Grid Style */}
      <div className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-600">Everything you need to succeed</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className={`group p-8 rounded-3xl transition-all duration-300 hover:-translate-y-2 ${idx === 0
                    ? "bg-gradient-to-br from-green-50 to-green-100 md:col-span-2"
                    : idx === 1
                      ? "bg-gradient-to-br from-green-50 to-green-100"
                      : idx === 2
                        ? "bg-gradient-to-br from-green-50 to-green-100 md:col-span-2 lg:col-span-1"
                        : "bg-gradient-to-br from-orange-50 to-orange-100"
                  }`}
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${idx === 0
                      ? "bg-green-500"
                      : idx === 1
                        ? "bg-green-500"
                        : idx === 2
                          ? "bg-green-500"
                          : "bg-orange-500"
                    }`}
                >
                  {idx === 0 ? (
                    <Zap className="w-6 h-6 text-white" />
                  ) : idx === 1 ? (
                    <Shield className="w-6 h-6 text-white" />
                  ) : idx === 2 ? (
                    <Sparkles className="w-6 h-6 text-white" />
                  ) : (
                    <Check className="w-6 h-6 text-white" />
                  )}
                </div>
                <p className="text-gray-800 font-medium leading-relaxed">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Video Section */}
      {video && (
        <div className="py-24 bg-gradient-to-r from-gray-900 to-green-900">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">See It In Action</h2>
              <p className="text-xl text-green-200">Watch how our solution transforms your workflow</p>
            </div>

            <div className="relative max-w-5xl mx-auto">
              <div className="absolute -inset-4 bg-gradient-to-r from-green-600 to-green-600 rounded-3xl blur-2xl opacity-30" />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <div className="aspect-video">
                  {video.includes("youtube.com") || video.includes("youtu.be") ? (
                    <iframe
                      className="w-full h-full"
                      src={
                        video.includes("youtube.com")
                          ? video.replace("watch?v=", "embed/")
                          : video.replace("youtu.be/", "youtube.com/embed/")
                      }
                      title="YouTube video player"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  ) : (
                    <video className="w-full h-full object-cover" controls src={video} poster={image}>
                      Your browser does not support the video tag.
                    </video>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Screenshots Gallery - Masonry Style */}
      <div className="py-24 bg-gradient-to-br from-slate-50 to-green-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Platform Gallery</h2>
            <p className="text-xl text-gray-600">Explore every detail of our interface</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {screenshots.map((src, idx) => (
              <div
                key={idx}
                className={`group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 ${idx === 0 ? "md:row-span-2" : ""
                  }`}
              >
                <div className={`relative bg-white ${idx === 0 ? "h-96 lg:h-[500px]" : "h-64"}`}>
                  <Image
                    src={src || "/placeholder.svg"}
                    alt={`Screenshot ${idx + 1}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Technical Specifications - Modern Cards */}
      <div className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Technical Excellence</h2>
            <p className="text-xl text-gray-600">Built with cutting-edge technology stack</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <SpecCard title="Frontend" items={techSpecs.frontend} gradient="from-green-500 to-cyan-500" />
            <SpecCard title="Backend" items={techSpecs.backend} gradient="from-green-500 to-pink-500" />
          </div>
        </div>
      </div>
    </div>
  )
}

const SpecCard = ({ title, items, gradient }: { title: string; items: string[]; gradient: string }) => (
  <div className="group relative">
    <div
      className={`absolute -inset-1 bg-gradient-to-r ${gradient} rounded-3xl blur-lg opacity-25 group-hover:opacity-40 transition-opacity duration-300`}
    />
    <div className="relative bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
      <div className="flex items-center mb-6">
        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-r ${gradient} flex items-center justify-center mr-4`}>
          <Zap className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900">{title}</h3>
      </div>
      <div className="space-y-4">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-start group/item">
            <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center mr-3 mt-0.5 group-hover/item:bg-green-200 transition-colors">
              <Check className="h-3 w-3 text-green-600" />
            </div>
            <span className="text-gray-700 leading-relaxed">{item}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
)

export default ProductShowcase
