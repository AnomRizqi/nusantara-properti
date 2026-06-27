/**
 * ================================================================
 * NUSANTARA PROPERTY - APPLICATION SCRIPT
 * Dynamic property catalogs, modals, counters, and smooth UI flow
 * ================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // Properties Data
    const propertiesData = [
        {
            id: 1,
            title: "Amaryllis Residence",
            location: "BSD City",
            city: "bsd",
            price: "Rp 4.5 Milyar",
            priceRaw: 4500000000,
            status: "Featured",
            badgeClass: "featured",
            type: "Rumah Modern Tropis",
            lt: "220 m²",
            lb: "180 m²",
            kt: 4,
            km: 4,
            description: "Amaryllis Residence merupakan hunian berkonsep modern tropical di jantung BSD City. Menawarkan keseimbangan sempurna antara kemewahan arsitektur kontemporer dengan ruang hijau yang asri. Didesain khusus dengan sirkulasi udara optimal dan pencahayaan alami yang melimpah untuk mendukung gaya hidup sehat keluarga modern.",
            images: [
                "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
            ],
            specs: {
                "Pondasi": "Tiang Pancang / Beton Bertulang",
                "Dinding": "Bata Merah Plester Aci, Cat Jotun",
                "Lantai": "Granit Tile 80x80 (Utama) & Parquet (Kamar)",
                "Atap": "Rangka Baja Ringan, Genteng Keramik",
                "Kusen & Pintu": "Alumunium YKK & Pintu Solid Engineering Wood",
                "Sanitair": "Toto Premium Series",
                "Daya Listrik": "4400 Watt",
                "Sumber Air": "PDAM + Jet Pump"
            },
            facilities: ["Smart Home System", "Double Garage", "Private Garden", "24/7 Security"],
            mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15862.062294157053!2d106.61864195!3d-6.30099515!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69fb9b3e1afb5d%3A0xc3b838706d34b3d7!2sBSD%20City%2C%20Tangerang%20Regency%2C%20Banten!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid",
            floorPlanSvg: `<svg viewBox="0 0 400 400" width="100%" height="100%" class="svg-floorplan" style="background:#FFF; padding:20px; border:1px solid #E2DDD5; border-radius:8px;">
                <rect x="20" y="20" width="360" height="360" fill="none" stroke="#2D2D2D" stroke-width="3"/>
                <!-- Teras -->
                <rect x="20" y="300" width="160" height="80" fill="#F5F1EC" stroke="#2D2D2D" stroke-width="2"/>
                <text x="100" y="345" font-family="Poppins" font-size="12" font-weight="600" text-anchor="middle" fill="#555">TERAS</text>
                <!-- Carport -->
                <rect x="180" y="240" width="200" height="140" fill="#E2DDD5" stroke="#2D2D2D" stroke-width="2" stroke-dasharray="5,5"/>
                <text x="280" y="320" font-family="Poppins" font-size="12" font-weight="600" text-anchor="middle" fill="#555">CARPORT</text>
                <!-- Ruang Tamu / Keluarga -->
                <rect x="20" y="100" width="220" height="200" fill="none" stroke="#2D2D2D" stroke-width="2"/>
                <text x="130" y="200" font-family="Poppins" font-size="12" font-weight="600" text-anchor="middle" fill="#555">R. KELUARGA / TAMU</text>
                <!-- Kamar Tidur Utama -->
                <rect x="240" y="100" width="140" height="140" fill="none" stroke="#2D2D2D" stroke-width="2"/>
                <text x="310" y="175" font-family="Poppins" font-size="11" font-weight="600" text-anchor="middle" fill="#555">K. TIDUR UTAMA</text>
                <!-- Dapur -->
                <rect x="20" y="20" width="120" height="80" fill="none" stroke="#2D2D2D" stroke-width="2"/>
                <text x="80" y="65" font-family="Poppins" font-size="11" font-weight="600" text-anchor="middle" fill="#555">DAPUR</text>
                <!-- Kamar Mandi -->
                <rect x="140" y="20" width="100" height="80" fill="none" stroke="#2D2D2D" stroke-width="2"/>
                <text x="190" y="65" font-family="Poppins" font-size="11" font-weight="600" text-anchor="middle" fill="#555">K. MANDI</text>
                <!-- Taman Belakang -->
                <rect x="240" y="20" width="140" height="80" fill="#F5F1EC" stroke="#2D2D2D" stroke-width="2"/>
                <text x="310" y="65" font-family="Poppins" font-size="11" font-weight="600" text-anchor="middle" fill="#555">TAMAN BELAKANG</text>
            </svg>`
        },
        {
            id: 2,
            title: "Kirana Sunset Villa",
            location: "Canggu, Bali",
            city: "bali",
            price: "Rp 8.2 Milyar",
            priceRaw: 8200000000,
            status: "Ready Stock",
            badgeClass: "ready",
            type: "Luxury Beachfront Villa",
            lt: "380 m²",
            lb: "290 m²",
            kt: 3,
            km: 3.5,
            description: "Sebuah mahakarya peristirahatan tropis mewah di Canggu, Bali. Kirana Sunset Villa didesain dengan gaya modern-Scandinavian yang menyatu harmonis dengan eksotisme alam Bali. Setiap kamar menawarkan pemandangan kolam renang pribadi luas yang langsung menghadap ke taman tropis yang rimbun.",
            images: [
                "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80"
            ],
            specs: {
                "Struktur": "Beton Bertulang Standard SNI",
                "Dinding": "Bata Merah Double Wall, Finishing Batu Alam Paras Kerobokan",
                "Lantai": "Full Travertine Marble & Kayu Ulin Solid (Dek Pool)",
                "Atap": "Sirap Kayu Ulin / Rangka Baja",
                "Pintu & Jendela": "Kayu Jati Solid Custom & Kaca Tempered 10mm",
                "Sanitair": "Kohler Premium Series",
                "Daya Listrik": "7700 Watt",
                "Pool Decking": "Batu Sukabumi Hijau & Dek Kayu Ulin"
            },
            facilities: ["Private Pool", "Fully Furnished", "Semi Outdoor Lounge", "Sunset Gazebo", "Security 24 Jam"],
            mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3944.3846670845347!2d115.1328424!3d-8.6473187!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd2387e076df6c9%3A0xd2bc5a6f2095f9c4!2sCanggu%2C%20Kuta%20Utara%2C%20Badung%20Regency%2C%20Bali!5e0!3m2!1sen!2sid!4v1700000000001!5m2!1sen!2sid",
            floorPlanSvg: `<svg viewBox="0 0 400 400" width="100%" height="100%" class="svg-floorplan" style="background:#FFF; padding:20px; border:1px solid #E2DDD5; border-radius:8px;">
                <rect x="20" y="20" width="360" height="360" fill="none" stroke="#2D2D2D" stroke-width="3"/>
                <!-- Kolam Renang Utama -->
                <rect x="20" y="20" width="120" height="360" fill="#D4E6F1" stroke="#2D2D2D" stroke-width="2"/>
                <text x="80" y="200" font-family="Poppins" font-size="12" font-weight="600" text-anchor="middle" fill="#2E4053">PRIVATE POOL</text>
                <!-- Sunken Lounge -->
                <rect x="140" y="280" width="100" height="100" fill="#F5F1EC" stroke="#2D2D2D" stroke-width="2"/>
                <text x="190" y="335" font-family="Poppins" font-size="10" font-weight="600" text-anchor="middle" fill="#555">SEMI-OUTDOOR<br/>LOUNGE</text>
                <!-- Kamar Tidur 1 -->
                <rect x="140" y="140" width="130" height="140" fill="none" stroke="#2D2D2D" stroke-width="2"/>
                <text x="205" y="215" font-family="Poppins" font-size="11" font-weight="600" text-anchor="middle" fill="#555">SUITE BEDROOM 1</text>
                <!-- Kamar Tidur 2 -->
                <rect x="270" y="140" width="110" height="140" fill="none" stroke="#2D2D2D" stroke-width="2"/>
                <text x="325" y="215" font-family="Poppins" font-size="11" font-weight="600" text-anchor="middle" fill="#555">BEDROOM 2</text>
                <!-- Living Room -->
                <rect x="140" y="20" width="240" height="120" fill="none" stroke="#2D2D2D" stroke-width="2"/>
                <text x="260" y="85" font-family="Poppins" font-size="12" font-weight="600" text-anchor="middle" fill="#555">MAIN LIVING AREA</text>
            </svg>`
        },
        {
            id: 3,
            title: "The Menteng Heritage",
            location: "Menteng, Jakarta",
            city: "jakarta",
            price: "Rp 15.0 Milyar",
            priceRaw: 15000000000,
            status: "Featured",
            badgeClass: "featured",
            type: "Heritage Premium Residence",
            lt: "450 m²",
            lb: "350 m²",
            kt: 5,
            km: 5,
            description: "Terletak di kawasan elit bersejarah Menteng, Jakarta Pusat. The Menteng Heritage memadukan desain klasik kolonial yang megah dengan fitur hunian modern tercanggih. Dirancang eksklusif bagi kalangan VIP yang mendambakan privasi tingkat tinggi, prestise, dan kenyamanan tanpa kompromi.",
            images: [
                "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=1200&q=80"
            ],
            specs: {
                "Pondasi": "Spun Pile Kedalaman 18 meter",
                "Struktur": "Beton K-350 Bertulang Besi Ulir",
                "Dinding": "Bata Merah Press Jumbo, Plester, Aci Halus, Cat Weathershield Premium",
                "Lantai": "Imported Italian Marble (Statutario) & Solid Oak Parquet",
                "Pintu & Kusen": "Pintu Utama Kayu Jati Tua Panel Profil Solid",
                "Sanitair": "Grohe & Villeroy & Boch",
                "Kelistrikan": "16500 Watt + Centralized Generator Back-up System",
                "AC": "Daikin VRV System (Centralized)"
            },
            facilities: ["Private Elevator", "Security Bulletproof Guardhouse", "Solar Panel Eco-Energy", "Private Pool & Rooftop Pavilion"],
            mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15865.18526569165!2d106.82855145!3d-6.2046467!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f41753177699%3A0xe212879c933994e6!2sMenteng%2C%20Central%20Jakarta%20City%2C%20Jakarta!5e0!3m2!1sen!2sid!4v1700000000002!5m2!1sen!2sid",
            floorPlanSvg: `<svg viewBox="0 0 400 400" width="100%" height="100%" class="svg-floorplan" style="background:#FFF; padding:20px; border:1px solid #E2DDD5; border-radius:8px;">
                <rect x="20" y="20" width="360" height="360" fill="none" stroke="#2D2D2D" stroke-width="3"/>
                <!-- Teras Depan Megah -->
                <rect x="20" y="320" width="360" height="60" fill="#F5F1EC" stroke="#2D2D2D" stroke-width="2"/>
                <text x="200" y="355" font-family="Poppins" font-size="12" font-weight="600" text-anchor="middle" fill="#555">GRANDE FOYER & PORTICO</text>
                <!-- Ruang Tamu Mewah -->
                <rect x="20" y="180" width="180" height="140" fill="none" stroke="#2D2D2D" stroke-width="2"/>
                <text x="110" y="260" font-family="Poppins" font-size="12" font-weight="600" text-anchor="middle" fill="#555">MAIN FOYER &<br/>RECEPTION ROOM</text>
                <!-- Ruang Makan & Keluarga -->
                <rect x="200" y="120" width="180" height="200" fill="none" stroke="#2D2D2D" stroke-width="2"/>
                <text x="290" y="230" font-family="Poppins" font-size="12" font-weight="600" text-anchor="middle" fill="#555">GRAND DINING &<br/>FAMILY SALON</text>
                <!-- Lift / Elevator -->
                <rect x="150" y="120" width="50" height="60" fill="#B68D40" stroke="#2D2D2D" stroke-width="2"/>
                <text x="175" y="155" font-family="Poppins" font-size="12" font-weight="600" text-anchor="middle" fill="#FFF">LIFT</text>
                <!-- Kamar Tidur Utama -->
                <rect x="20" y="20" width="180" height="100" fill="none" stroke="#2D2D2D" stroke-width="2"/>
                <text x="110" y="75" font-family="Poppins" font-size="11" font-weight="600" text-anchor="middle" fill="#555">VIP SUITE BEDROOM</text>
                <!-- Kitchen Area -->
                <rect x="200" y="20" width="180" height="100" fill="none" stroke="#2D2D2D" stroke-width="2"/>
                <text x="290" y="75" font-family="Poppins" font-size="11" font-weight="600" text-anchor="middle" fill="#555">GOURMET KITCHEN</text>
            </svg>`
        },
        {
            id: 4,
            title: "Dago Cliff Mansion",
            location: "Dago Hills, Bandung",
            city: "bandung",
            price: "Rp 5.8 Milyar",
            priceRaw: 5800000000,
            status: "Ready Stock",
            badgeClass: "ready",
            type: "Scandinavian Hillside Villa",
            lt: "310 m²",
            lb: "250 m²",
            kt: 4,
            km: 3,
            description: "Dago Cliff Mansion menawarkan hunian bergaya arsitektur Skandinavia di lereng bukit Dago yang sejuk. Dirancang khusus berundak mengikuti kontur tebing alami, menciptakan pemandangan panorama kota Bandung (city light view) yang memukau dari balkon berukuran luas di setiap lantai.",
            images: [
                "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
            ],
            specs: {
                "Struktur": "Pondasi Sumuran Beton untuk Lereng Tebing",
                "Dinding": "Hebal SNI, Plester, Aci, Cat Jotun Weatherproof",
                "Lantai": "Granit Tile Motif Kayu (Oak Wood Series)",
                "Atap": "Spandek Bitumen Berperedam Suara (Asphalt Shingle)",
                "Jendela": "Double Glass Aluminium System (Reduksi Suara & Suhu)",
                "Kelistrikan": "5500 Watt",
                "Air": "Submersible Deep Well (Sangat Jernih)"
            },
            facilities: ["Heated Water Jacuzzi", "Sky Deck Lounge", "Double Carport", "24 Hours Gate Guard", "Greenhouse Garden"],
            mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15844.757041444158!2d107.6258907!3d-6.86791165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e0d9b4b08709%3A0xe5015b6300435cf!2sDago%2C%20Coblong%2C%20Bandung%20City%2C%20West%20Java!5e0!3m2!1sen!2sid!4v1700000000003!5m2!1sen!2sid",
            floorPlanSvg: `<svg viewBox="0 0 400 400" width="100%" height="100%" class="svg-floorplan" style="background:#FFF; padding:20px; border:1px solid #E2DDD5; border-radius:8px;">
                <rect x="20" y="20" width="360" height="360" fill="none" stroke="#2D2D2D" stroke-width="3"/>
                <!-- Sky Deck Balkon -->
                <rect x="20" y="20" width="360" height="80" fill="#F5F1EC" stroke="#2D2D2D" stroke-width="2"/>
                <text x="200" y="65" font-family="Poppins" font-size="12" font-weight="600" text-anchor="middle" fill="#555">PANORAMIC SKY DECK</text>
                <!-- Living Room -->
                <rect x="20" y="100" width="220" height="160" fill="none" stroke="#2D2D2D" stroke-width="2"/>
                <text x="130" y="185" font-family="Poppins" font-size="12" font-weight="600" text-anchor="middle" fill="#555">SCANDINAVIAN<br/>LIVING ROOM</text>
                <!-- Kamar Tidur 1 -->
                <rect x="240" y="100" width="140" height="160" fill="none" stroke="#2D2D2D" stroke-width="2"/>
                <text x="310" y="185" font-family="Poppins" font-size="11" font-weight="600" text-anchor="middle" fill="#555">BEDROOM 1</text>
                <!-- Kamar Tidur 2 -->
                <rect x="20" y="260" width="160" height="120" fill="none" stroke="#2D2D2D" stroke-width="2"/>
                <text x="100" y="325" font-family="Poppins" font-size="11" font-weight="600" text-anchor="middle" fill="#555">BEDROOM 2</text>
                <!-- Carport -->
                <rect x="180" y="260" width="200" height="120" fill="#E2DDD5" stroke="#2D2D2D" stroke-width="2" stroke-dasharray="5,5"/>
                <text x="280" y="325" font-family="Poppins" font-size="12" font-weight="600" text-anchor="middle" fill="#555">DOUBLE CARPORT</text>
            </svg>`
        },
        {
            id: 5,
            title: "Pinehurst Mansion",
            location: "Alam Sutera, Tangerang",
            city: "sutera",
            price: "Rp 6.1 Milyar",
            priceRaw: 6100000000,
            status: "Indent",
            badgeClass: "indent",
            type: "Contemporary Eco-Minimalist",
            lt: "280 m²",
            lb: "220 m²",
            kt: 4,
            km: 4,
            description: "Pinehurst Mansion mengusung konsep hunian kontemporer ramah lingkungan di koridor utama Alam Sutera. Mengintegrasikan teknologi pemanenan air hujan (rainwater harvesting) dan sel surya atap, menjadikannya pilihan investasi masa depan yang pintar, mewah, dan berwawasan lingkungan.",
            images: [
                "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
            ],
            specs: {
                "Pondasi": "Mini Pile Kedalaman 12 meter",
                "Dinding": "Bata Merah Plaster & Conwood Decorative Finishing",
                "Lantai": "Homogeneous Tile 100x100 Premium Grade & Engineered Wood",
                "Atap": "Solar Panel integrated Roof & Alumunium Insulation",
                "Sistem Air": "Eco Filter System (Air Kran Siap Minum)",
                "Kelistrikan": "5500 Watt + Hybrid Solar Inverter 3KWP",
                "Smart System": "Full Smart Home Hub & Integrated CCTV IP Series"
            },
            facilities: ["Solar Power System", "High-Speed Fiber Optic ready", "Rainwater Harvesting Tank", "Clubhouse Access", "Jogging Lane"],
            mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15863.63945417855!2d106.65757825!3d-6.23603405!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69fda13c12658b%3A0x6283ffb25cbfe639!2sAlam%20Sutera%2C%20Serpong%20Utara%2C%20Tangerang%20City%2C%20Banten!5e0!3m2!1sen!2sid!4v1700000000004!5m2!1sen!2sid",
            floorPlanSvg: `<svg viewBox="0 0 400 400" width="100%" height="100%" class="svg-floorplan" style="background:#FFF; padding:20px; border:1px solid #E2DDD5; border-radius:8px;">
                <rect x="20" y="20" width="360" height="360" fill="none" stroke="#2D2D2D" stroke-width="3"/>
                <!-- Courtyard / Taman Dalam -->
                <rect x="140" y="140" width="120" height="120" fill="#F5F1EC" stroke="#2D2D2D" stroke-width="2"/>
                <text x="200" y="205" font-family="Poppins" font-size="11" font-weight="600" text-anchor="middle" fill="#555">ECO COURTYARD</text>
                <!-- Ruang Makan -->
                <rect x="20" y="20" width="240" height="120" fill="none" stroke="#2D2D2D" stroke-width="2"/>
                <text x="140" y="85" font-family="Poppins" font-size="12" font-weight="600" text-anchor="middle" fill="#555">DINING & PANTRY</text>
                <!-- Master Suite -->
                <rect x="260" y="20" width="120" height="240" fill="none" stroke="#2D2D2D" stroke-width="2"/>
                <text x="320" y="145" font-family="Poppins" font-size="11" font-weight="600" text-anchor="middle" fill="#555">MASTER SUITE</text>
                <!-- Ruang Tamu -->
                <rect x="20" y="140" width="120" height="120" fill="none" stroke="#2D2D2D" stroke-width="2"/>
                <text x="80" y="205" font-family="Poppins" font-size="12" font-weight="600" text-anchor="middle" fill="#555">LIVING ROOM</text>
                <!-- Garasi / Carport -->
                <rect x="20" y="260" width="240" height="120" fill="#E2DDD5" stroke="#2D2D2D" stroke-width="2" stroke-dasharray="5,5"/>
                <text x="140" y="325" font-family="Poppins" font-size="12" font-weight="600" text-anchor="middle" fill="#555">GARASI / CARPORT</text>
                <!-- Kamar Tidur Anak -->
                <rect x="260" y="260" width="120" height="120" fill="none" stroke="#2D2D2D" stroke-width="2"/>
                <text x="320" y="325" font-family="Poppins" font-size="11" font-weight="600" text-anchor="middle" fill="#555">K. ANAK</text>
            </svg>`
        },
        {
            id: 6,
            title: "Yogyakarta Royal Pavilion",
            location: "Sleman, Yogyakarta",
            city: "yogyakarta",
            price: "Rp 3.2 Milyar",
            priceRaw: 3200000000,
            status: "Featured",
            badgeClass: "featured",
            type: "Modern Javanese Resort House",
            lt: "260 m²",
            lb: "190 m²",
            kt: 3,
            km: 3,
            description: "Menggabungkan keanggunan struktur Joglo khas Jawa dengan efisiensi desain modern minimalis. Royal Pavilion yang berlokasi di Sleman menawarkan suasana tenang dengan pemandangan langsung Gunung Merapi. Pilihan ideal untuk hunian masa pensiun yang damai atau investasi villa sewa berpenghasilan tinggi.",
            images: [
                "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80"
            ],
            specs: {
                "Pondasi": "Pondasi Cakar Ayam & Lajur Batu Kali",
                "Tiang Utama (Soko Guru)": "Kayu Jati Kebon Kering Terpilih Diameter 20cm",
                "Dinding": "Bata Ekspos Tempel Finishing Matte & Plester Aci",
                "Lantai": "Ubin Tegel Custom Klasik Khas Yogyakarta & Teraso",
                "Atap": "Genteng Tanah Liat Oven Godean / Kerangka Kayu Jati",
                "Sanitair": "Toto Klasik White Series",
                "Kelistrikan": "3500 Watt",
                "Sumber Air": "Sumur Bor Pompa Celup (Air Melimpah Lereng Merapi)"
            },
            facilities: ["Pendopo / Gazebo Joglo", "Eco Garden", "Open Concept Kitchen", "24 Hours Cluster Gate System", "CCTV Monitor"],
            mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.521877995166!2d110.370335!3d-7.734438!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a58fd110f0aff%3A0xe54ad4517b6a4a4!2sSleman%20Regency%2C%20Special%20Region%20of%20Yogyakarta!5e0!3m2!1sen!2sid!4v1700000000005!5m2!1sen!2sid",
            floorPlanSvg: `<svg viewBox="0 0 400 400" width="100%" height="100%" class="svg-floorplan" style="background:#FFF; padding:20px; border:1px solid #E2DDD5; border-radius:8px;">
                <rect x="20" y="20" width="360" height="360" fill="none" stroke="#2D2D2D" stroke-width="3"/>
                <!-- Pendopo / Joglo Semi Outdoor -->
                <rect x="20" y="240" width="360" height="140" fill="#F5F1EC" stroke="#2D2D2D" stroke-width="2"/>
                <text x="200" y="315" font-family="Poppins" font-size="12" font-weight="600" text-anchor="middle" fill="#555">PENDOPO OUTDOOR LOUNGE</text>
                <!-- Tiang Joglo -->
                <circle cx="100" cy="280" r="5" fill="#B68D40"/>
                <circle cx="100" cy="340" r="5" fill="#B68D40"/>
                <circle cx="300" cy="280" r="5" fill="#B68D40"/>
                <circle cx="300" cy="340" r="5" fill="#B68D40"/>
                <!-- Living Room -->
                <rect x="20" y="120" width="200" height="120" fill="none" stroke="#2D2D2D" stroke-width="2"/>
                <text x="120" y="185" font-family="Poppins" font-size="12" font-weight="600" text-anchor="middle" fill="#555">MAIN PAVILION</text>
                <!-- Kamar Utama -->
                <rect x="220" y="120" width="140" height="120" fill="none" stroke="#2D2D2D" stroke-width="2"/>
                <text x="290" y="185" font-family="Poppins" font-size="11" font-weight="600" text-anchor="middle" fill="#555">K. UTAMA</text>
                <!-- Dapur Open Space -->
                <rect x="20" y="20" width="160" height="100" fill="none" stroke="#2D2D2D" stroke-width="2"/>
                <text x="100" y="75" font-family="Poppins" font-size="11" font-weight="600" text-anchor="middle" fill="#555">DAPUR & R. MAKAN</text>
                <!-- Kamar Tidur 2 -->
                <rect x="180" y="20" width="110" height="100" fill="none" stroke="#2D2D2D" stroke-width="2"/>
                <text x="235" y="75" font-family="Poppins" font-size="11" font-weight="600" text-anchor="middle" fill="#555">K. TIDUR 2</text>
                <!-- Kamar Mandi -->
                <rect x="290" y="20" width="90" height="100" fill="none" stroke="#2D2D2D" stroke-width="2"/>
                <text x="335" y="75" font-family="Poppins" font-size="11" font-weight="600" text-anchor="middle" fill="#555">KM</text>
            </svg>`
        }
    ];

    // Swiper instances tracking
    let modalSwiperInstance = null;

    // --- DOM Elements ---
    const preloader = document.getElementById('preloader');
    const header = document.querySelector('.header');
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const propertiesGrid = document.getElementById('properties-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // Counter Statistics
    const statsSection = document.getElementById('tentang');
    const statNums = document.querySelectorAll('.stat-num');
    let countersStarted = false;

    // Modals
    const detailModal = document.getElementById('detail-modal');
    const lightboxModal = document.getElementById('lightbox-modal');

    // Contact Form
    const contactForm = document.getElementById('contact-form');
    const toast = document.getElementById('toast-success');

    // --- Loading Overlay removal ---
    window.addEventListener('load', () => {
        if (preloader) {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
            setTimeout(() => {
                preloader.remove();
            }, 500);
        }
    });

    // --- Sticky Header Scroll Effect ---
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Scroll Spy & Smooth Scroll Active Class Toggle ---
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 120; // Offset for header height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < (sectionTop + sectionHeight)) {
                current = section.getAttribute('id');
            }
        });

        // Highlight Desktop Link
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });

        // Highlight Mobile Link
        mobileNavLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // --- Hamburger Menu Toggle ---
    if (hamburger && mobileMenu) {
        const toggleMobileMenu = () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            // Prevent background body scroll when mobile menu is open
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
        };

        hamburger.addEventListener('click', toggleMobileMenu);

        // Close mobile menu when a link is clicked
        const mobileLinks = mobileMenu.querySelectorAll('.mobile-nav-link, .btn');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });
    }

    // --- Statistics Counter Animation ---
    const startCounters = () => {
        statNums.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'), 10);
            const duration = 2000; // 2 seconds
            const speed = duration / target;
            let currentNum = 0;

            const updateCount = () => {
                // Determine increment size (smoother scaling for high numbers)
                let increment = Math.ceil(target / 100);
                if (currentNum + increment >= target) {
                    stat.innerText = target.toLocaleString('id-ID') + (stat.getAttribute('data-suffix') || '');
                } else {
                    currentNum += increment;
                    stat.innerText = currentNum.toLocaleString('id-ID') + (stat.getAttribute('data-suffix') || '');
                    setTimeout(updateCount, speed * increment);
                }
            };
            updateCount();
        });
    };

    if (statsSection && statNums.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersStarted) {
                    countersStarted = true;
                    startCounters();
                }
            });
        }, { threshold: 0.2 });

        observer.observe(statsSection);
    }

    // --- Tab Button Switching ---
    const setupTabs = (tabBtnClass, tabPaneClass) => {
        const tabBtns = document.querySelectorAll(`.${tabBtnClass}`);
        const tabPanes = document.querySelectorAll(`.${tabPaneClass}`);

        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const targetTab = btn.getAttribute('data-tab');

                // Remove active class from all buttons and panes
                tabBtns.forEach(b => b.classList.remove('active'));
                tabPanes.forEach(p => p.classList.remove('active'));

                // Add active class to clicked button and matched pane
                btn.classList.add('active');
                const matchedPane = document.getElementById(targetTab);
                if (matchedPane) matchedPane.classList.add('active');
            });
        });
    };

    // Initialize tabs for About Us
    setupTabs('about-tab-btn', 'about-tab-pane');

    // --- Dynamic Property Catalog Creation ---
    const generatePropertyCards = (data) => {
        if (!propertiesGrid) return;
        propertiesGrid.innerHTML = '';

        data.forEach((prop, index) => {
            const delay = (index % 3) * 150; // Stagger effect for cards
            const cardHTML = `
                <div class="property-card" data-aos="fade-up" data-aos-delay="${delay}">
                    <div class="property-img-wrapper">
                        <img src="${prop.images[0]}" class="property-img" alt="${prop.title}" loading="lazy">
                        <span class="property-badge ${prop.badgeClass}">${prop.status}</span>
                        <div class="property-price-tag">${prop.price}</div>
                    </div>
                    <div class="property-info">
                        <div class="property-location">
                            <i class="fa-solid fa-location-dot"></i> ${prop.location}
                        </div>
                        <h3 class="property-title">${prop.title}</h3>
                        <p class="property-desc">${prop.description.substring(0, 100)}...</p>
                        <div class="property-specs-grid">
                            <div class="spec-box">
                                <i class="fa-solid fa-maximize spec-icon"></i>
                                <span class="spec-val">${prop.lt}</span>
                                <span class="spec-lbl">LT</span>
                            </div>
                            <div class="spec-box">
                                <i class="fa-solid fa-house spec-icon"></i>
                                <span class="spec-val">${prop.lb}</span>
                                <span class="spec-lbl">LB</span>
                            </div>
                            <div class="spec-box">
                                <i class="fa-solid fa-bed spec-icon"></i>
                                <span class="spec-val">${prop.kt}</span>
                                <span class="spec-lbl">KT</span>
                            </div>
                            <div class="spec-box">
                                <i class="fa-solid fa-bath spec-icon"></i>
                                <span class="spec-val">${prop.km}</span>
                                <span class="spec-lbl">KM</span>
                            </div>
                        </div>
                        <button class="btn btn-outline property-card-btn view-detail-trigger" data-id="${prop.id}">
                            Lihat Detail <i class="fa-solid fa-arrow-right"></i>
                        </button>
                    </div>
                </div>
            `;
            propertiesGrid.insertAdjacentHTML('beforeend', cardHTML);
        });

        // Add event listener to triggers inside generated html
        setupDetailTriggers();
    };

    // Filter properties click handlers
    if (filterButtons.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterVal = btn.getAttribute('data-filter');
                if (filterVal === 'all') {
                    generatePropertyCards(propertiesData);
                } else {
                    const filteredData = propertiesData.filter(prop => prop.city === filterVal);
                    generatePropertyCards(filteredData);
                }
                
                // Refresh AOS positions since heights of content can shift grid items
                if (typeof AOS !== 'undefined') {
                    AOS.refresh();
                }
            });
        });
    }

    // Initial properties render
    generatePropertyCards(propertiesData);

    // --- Property Detail Modal Setup ---
    const openModal = (modalEl) => {
        if (!modalEl) return;
        modalEl.style.display = 'flex';
        setTimeout(() => {
            modalEl.classList.add('show');
            document.body.style.overflow = 'hidden';
        }, 10);
    };

    const closeModal = (modalEl) => {
        if (!modalEl) return;
        modalEl.classList.remove('show');
        document.body.style.overflow = 'auto';
        setTimeout(() => {
            modalEl.style.display = 'none';
        }, 400);
    };

    // Setup detail button click triggers
    function setupDetailTriggers() {
        const triggers = document.querySelectorAll('.view-detail-trigger');
        triggers.forEach(trigger => {
            trigger.addEventListener('click', () => {
                const id = parseInt(trigger.getAttribute('data-id'), 10);
                populateAndOpenDetailModal(id);
            });
        });
    }

    // Populate modal dynamically with property info
    const populateAndOpenDetailModal = (id) => {
        const prop = propertiesData.find(p => p.id === id);
        if (!prop || !detailModal) return;

        // Destroy previous swiper instance if exists
        if (modalSwiperInstance) {
            modalSwiperInstance.destroy(true, true);
            modalSwiperInstance = null;
        }

        // Swiper gallery rendering
        const swiperWrapper = detailModal.querySelector('.swiper-wrapper');
        swiperWrapper.innerHTML = '';
        prop.images.forEach(imgUrl => {
            swiperWrapper.insertAdjacentHTML('beforeend', `
                <div class="swiper-slide">
                    <img src="${imgUrl}" alt="${prop.title}" loading="lazy">
                </div>
            `);
        });

        // Textual info rendering
        detailModal.querySelector('.modal-prop-location').innerHTML = `<i class="fa-solid fa-location-dot"></i> ${prop.location}`;
        detailModal.querySelector('.modal-prop-title').innerText = prop.title;
        detailModal.querySelector('.modal-prop-price').innerText = prop.price;
        detailModal.querySelector('.modal-desc').innerText = prop.description;

        // Specifications tab rendering
        const specTable = detailModal.querySelector('#spec-table-list');
        specTable.innerHTML = '';
        Object.entries(prop.specs).forEach(([specKey, specVal]) => {
            specTable.insertAdjacentHTML('beforeend', `
                <div class="spec-list-item">
                    <span class="spec-name">${specKey}</span>
                    <span class="spec-value">${specVal}</span>
                </div>
            `);
        });

        // Floor plan tab rendering
        const floorPlanContainer = detailModal.querySelector('#floorplan-container');
        floorPlanContainer.innerHTML = prop.floorPlanSvg;

        // Facilities tag list rendering
        const facilitiesList = detailModal.querySelector('.modal-facilities-list');
        facilitiesList.innerHTML = '';
        prop.facilities.forEach(fac => {
            facilitiesList.insertAdjacentHTML('beforeend', `
                <span class="modal-facility-tag"><i class="fa-solid fa-check"></i> ${fac}</span>
            `);
        });

        // Map rendering
        const mapContainer = detailModal.querySelector('.modal-map-wrapper');
        mapContainer.innerHTML = `<iframe src="${prop.mapUrl}" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;

        // Action Buttons Setup
        const waTemplateMsg = `Halo, saya tertarik dengan properti ${prop.title} di ${prop.location} seharga ${prop.price} yang ditawarkan di website Nusantara Property. Mohon informasi lebih lanjut.`;
        const waLink = `https://wa.me/6281310760352?text=${encodeURIComponent(waTemplateMsg)}`;
        
        detailModal.querySelector('.modal-wa-btn').setAttribute('href', waLink);
        
        // Setup inner specs vs floor plan tab switching
        setupTabs('detail-tab-btn', 'detail-tab-pane');
        
        // Activate specifications tab by default on open
        const defaultTabBtn = detailModal.querySelector('.detail-tab-btn[data-tab="spec-tab"]');
        if (defaultTabBtn) defaultTabBtn.click();

        // Open the modal layout
        openModal(detailModal);

        // Initialize Swiper after modal becomes visible to avoid slide size bugs
        setTimeout(() => {
            modalSwiperInstance = new Swiper('.modal-swiper', {
                loop: true,
                speed: 600,
                autoplay: {
                    delay: 4000,
                    disableOnInteraction: false,
                },
                navigation: {
                    nextEl: '.modal-swiper-next',
                    prevEl: '.modal-swiper-prev',
                },
                pagination: {
                    el: '.swiper-pagination',
                    clickable: true,
                }
            });
        }, 100);
    };

    // Close Modals Click Listeners
    const modalCloseButtons = document.querySelectorAll('.modal-close-btn, .modal-backdrop');
    modalCloseButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modalEl = btn.closest('.modal');
            if (modalEl) closeModal(modalEl);
        });
    });

    // --- Lightbox Modal for Gallery Masonry ---
    const galleryItems = document.querySelectorAll('.gallery-item');
    if (galleryItems.length > 0 && lightboxModal) {
        const lightboxImg = lightboxModal.querySelector('.lightbox-img');
        const lightboxCaption = lightboxModal.querySelector('.lightbox-caption');

        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                const imgEl = item.querySelector('.gallery-img');
                const title = item.querySelector('.gallery-title').innerText;
                const loc = item.querySelector('.gallery-location').innerText;
                
                if (imgEl && lightboxImg) {
                    lightboxImg.setAttribute('src', imgEl.getAttribute('src'));
                    lightboxCaption.innerText = `${title} - ${loc}`;
                    openModal(lightboxModal);
                }
            });
        });
        
        // Close Lightbox clicking backdrop or X
        const lightboxClose = lightboxModal.querySelector('.lightbox-close-btn');
        const lightboxBackdrop = lightboxModal.querySelector('.lightbox-backdrop');
        
        [lightboxClose, lightboxBackdrop].forEach(el => {
            if (el) {
                el.addEventListener('click', () => {
                    closeModal(lightboxModal);
                });
            }
        });
    }

    // --- FAQ Accordion Logic ---
    const faqHeaders = document.querySelectorAll('.faq-header');
    faqHeaders.forEach(headerEl => {
        headerEl.addEventListener('click', () => {
            const faqItem = headerEl.parentElement;
            const faqBody = faqItem.querySelector('.faq-body');
            const isActive = faqItem.classList.contains('active');

            // Close all other items first
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-body').style.maxHeight = null;
            });

            if (!isActive) {
                faqItem.classList.add('active');
                faqBody.style.maxHeight = faqBody.scrollHeight + "px";
            }
        });
    });

    // --- Contact Form Submission & Toast Trigger ---
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Collect Form Values
            const name = document.getElementById('form-name').value;
            const phone = document.getElementById('form-phone').value;
            const property = document.getElementById('form-property').value;
            const message = document.getElementById('form-message').value;

            // WhatsApp Redirection with custom form values
            const formattedMsg = `Halo Nusantara Property,\n\nSaya ingin berkonsultasi mengenai properti berikut:\n\n` + 
                                 `- Nama: ${name}\n` +
                                 `- No. HP: ${phone}\n` + 
                                 `- Pilihan Properti: ${property}\n` +
                                 `- Pesan Tambahan: ${message}\n\n` +
                                 `Mohon informasi lebih lanjut. Terima kasih.`;
            
            const whatsappLink = `https://wa.me/6281310760352?text=${encodeURIComponent(formattedMsg)}`;
            
            // Show dynamic success toast notification
            if (toast) {
                toast.classList.add('show');
                setTimeout(() => {
                    toast.classList.remove('show');
                }, 4000);
            }

            // Reset the form
            contactForm.reset();

            // Redirect after delay to allow toast to show
            setTimeout(() => {
                window.open(whatsappLink, '_blank');
            }, 1200);
        });
    }
});
