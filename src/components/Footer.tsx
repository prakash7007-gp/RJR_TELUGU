import Link from 'next/link';
import { Facebook, Youtube, Instagram, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-primary-950 text-white pt-24 pb-12 relative overflow-hidden">
            {/* Subtle decorative element */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-secondary to-transparent opacity-30"></div>
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                <div>
                    <h3 className="text-2xl font-bold mb-6 text-secondary">RJR Herbal Hospitals</h3>
                    <p className="text-primary-100/60 text-sm leading-relaxed mb-8">
                        150 సంవత్సరాలకు పైగా అనుభవంతో, సిద్ధ, ఆయుర్వేద మరియు యునాని వైద్యంలో మేము అగ్రగామిగా ఉన్నాము. ప్రపంచ స్థాయి నాణ్యమైన చికిత్స మా ప్రత్యేకత.
                    </p>
                    <div className="flex space-x-4">
                        <Link href="#" className="w-11 h-11 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-secondary hover:border-secondary transition-all group">
                            <Facebook size={20} className="group-hover:text-primary-950 transition-colors" />
                        </Link>
                        <Link href="#" className="w-11 h-11 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-secondary hover:border-secondary transition-all group">
                            <Youtube size={20} className="group-hover:text-primary-950 transition-colors" />
                        </Link>
                        <Link href="#" className="w-11 h-11 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-secondary hover:border-secondary transition-all group">
                            <Instagram size={20} className="group-hover:text-primary-950 transition-colors" />
                        </Link>
                    </div>
                </div>

                <div>
                    <h4 className="text-lg font-bold mb-6 text-white border-b-2 border-secondary pb-2 inline-block">ముఖ్యమైన లింకులు</h4>
                    <ul className="space-y-4 text-sm">
                        <li><Link href="/" className="text-primary-100/60 hover:text-secondary transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-secondary/30 rounded-full group-hover:scale-150 transition-transform"></span> హోమ్ (Home)</Link></li>
                        <li><Link href="/about" className="text-primary-100/60 hover:text-secondary transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-secondary/30 rounded-full group-hover:scale-150 transition-transform"></span> మా గురించి (About Us)</Link></li>
                        <li><Link href="/treatments" className="text-primary-100/60 hover:text-secondary transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-secondary/30 rounded-full group-hover:scale-150 transition-transform"></span> చికిత్సలు (Treatments)</Link></li>
                        <li><Link href="/ipd" className="text-primary-100/60 hover:text-secondary transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-secondary/30 rounded-full group-hover:scale-150 transition-transform"></span> IPD సేవలు (In-Patient)</Link></li>
                        <li><Link href="/quality-testing-lab" className="text-primary-100/60 hover:text-secondary transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-secondary/30 rounded-full group-hover:scale-150 transition-transform"></span> క్వాలిటీ చెక్ (Quality Check)</Link></li>
                        <li><Link href="/gallery" className="text-primary-100/60 hover:text-secondary transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-secondary/30 rounded-full group-hover:scale-150 transition-transform"></span> గ్యాలరీ (Gallery)</Link></li>
                        <li><Link href="/contact" className="text-primary-100/60 hover:text-secondary transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-secondary/30 rounded-full group-hover:scale-150 transition-transform"></span> సంప్రదించండి (Contact)</Link></li>
                        <li><Link href="/appointment" className="text-primary-100/60 hover:text-secondary transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-secondary/30 rounded-full group-hover:scale-150 transition-transform"></span> నియామకాలు (Book Appointment)</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-lg font-bold mb-6 text-white border-b-2 border-secondary pb-2 inline-block">ప్రధాన శాఖలు (Our Branches)</h4>
                    <ul className="grid grid-cols-2 gap-2 text-sm text-primary-100/60">
                        <li>చెన్నై (Chennai)</li>
                        <li>హైదరాబాద్ (Hyderabad)</li>
                        <li>విజయవాడ (Vijayawada)</li>
                        <li>విశాఖపట్నం (Vizag)</li>
                        <li>బెంగళూరు (Bangalore)</li>
                        <li>కోయంబత్తూర్ (Coimbatore)</li>
                        <li>మదురై (Madurai)</li>
                        <li>తిరుపతి (Tirupati)</li>
                    </ul>
                    <Link href="/branches" className="text-secondary text-xs font-bold mt-4 block hover:underline">అన్ని శాఖలను చూడండి &rarr;</Link>
                </div>

                <div>
                    <h4 className="text-lg font-bold mb-6 text-white border-b-2 border-secondary pb-2 inline-block">సంప్రదించండి (Contact Us)</h4>
                    <ul className="space-y-6 text-sm">
                        <li className="flex gap-4">
                            <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center shrink-0 border border-secondary/20">
                                <Phone size={18} className="text-secondary" />
                            </div>
                            <div>
                                <p className="text-primary-50 font-bold mb-1">+91 78711 11115</p>
                                <p className="text-primary-100/60">+91 85911 22222</p>
                            </div>
                        </li>
                        <li className="flex gap-4">
                            <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center shrink-0 border border-secondary/20">
                                <Mail size={18} className="text-secondary" />
                            </div>
                            <p className="text-primary-100/60 flex items-center">info@rjrherbalhospitals.com</p>
                        </li>
                        <li className="flex gap-4">
                            <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center shrink-0 border border-secondary/20">
                                <MapPin size={18} className="text-secondary" />
                            </div>
                            <p className="text-primary-100/60 leading-relaxed">
                                No.150, Habibulla Road, T. Nagar, <br />
                                Chennai, Tamil Nadu - 600017
                            </p>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-white/10 pt-8 mt-8">
                <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} RJR Herbal Hospitals. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="#" className="hover:text-white transition">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

