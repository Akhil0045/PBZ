import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-white border-t border-gray-100 pt-12 pb-24 md:pb-12 mt-12">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    {/* Brand Info */}
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2 mb-4">
                            <span className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white text-lg">P</span>
                            PBZ
                        </h2>
                        <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                            Fetching you the crispiest parathas and cheesiest pizzas since 2024.
                            Taste the difference with our premium ingredients and passion for food.
                        </p>
                    </div>

                    {/* Quick Links (Visual only) */}
                    <div>
                        <h3 className="font-bold text-gray-900 mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li><a href="#" className="hover:text-orange-500 transition-colors">Our Story</a></li>
                            <li><a href="#" className="hover:text-orange-500 transition-colors">Menu</a></li>
                            <li><a href="#" className="hover:text-orange-500 transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-orange-500 transition-colors">Privacy Policy</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="font-bold text-gray-900 mb-4">Contact Us</h3>
                        <ul className="space-y-3 text-sm text-gray-500">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-orange-500 shrink-0" />
                                <span>123, Flavor Street, Foodie Zone,<br /> Bangalore, Karnataka - 560001</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-orange-500 shrink-0" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-orange-500 shrink-0" />
                                <span>hello@pbz-food.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-gray-400">
                        © {new Date().getFullYear()} PBZ Restaurant. All rights reserved.
                    </p>
                    <div className="flex gap-4">
                        <SocialIcon icon={Facebook} />
                        <SocialIcon icon={Instagram} />
                        <SocialIcon icon={Twitter} />
                    </div>
                </div>
            </div>
        </footer>
    );
}

function SocialIcon({ icon: Icon }) {
    return (
        <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-50 text-gray-400 hover:bg-orange-500 hover:text-white transition-all duration-300">
            <Icon className="w-4 h-4" />
        </a>
    );
}
