/* ================================================
   PINK ROSE — data.js
   All product, service, team & gallery data
   ================================================ */

const PRODS = [
  { id:1, name:'Rose Glow Serum',    brand:'Pink Rose', cat:'skincare', price:1299, old:1599, img:'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&auto=format&fit=crop&q=80', badge:'bestseller', rating:4.8, reviews:142 },
  { id:2, name:'Velvet Matte Lipstick', brand:'Pink Rose', cat:'makeup',   price:549,  old:699,  img:'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400&auto=format&fit=crop&q=80', badge:'new',        rating:4.7, reviews:88  },
  { id:3, name:'Keratin Repair Mask', brand:'Pink Rose', cat:'hair',      price:899,  old:0,    img:'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&auto=format&fit=crop&q=80', badge:'organic',    rating:4.9, reviews:207 },
  { id:4, name:'Gel Nail Polish Set', brand:'Pink Rose', cat:'nails',     price:1199, old:1499, img:'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&auto=format&fit=crop&q=80', badge:'sale',       rating:4.6, reviews:95  },
  { id:5, name:'Bridal Glow Kit',    brand:'Pink Rose', cat:'gifting',   price:2999, old:3799, img:'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&auto=format&fit=crop&q=80', badge:'hot',        rating:4.9, reviews:54  },
  { id:6, name:'Argan Hair Oil',     brand:'Pink Rose', cat:'hair',      price:699,  old:0,    img:'https://images.unsplash.com/photo-1519415387722-a1c3bbef716c?w=400&auto=format&fit=crop&q=80', badge:'organic',    rating:4.7, reviews:118 },
  { id:7, name:'HD Foundation SPF20',brand:'Pink Rose', cat:'makeup',    price:1499, old:0,    img:'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&auto=format&fit=crop&q=80', badge:'new',        rating:4.6, reviews:76  },
  { id:8, name:'Rose Water Toner',   brand:'Pink Rose', cat:'skincare',  price:449,  old:0,    img:'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&auto=format&fit=crop&q=80', badge:'',           rating:4.5, reviews:63  },
];

const SVCS = [
  { id:1, name:'HydraFacial Treatment',   cat:'facial',  price:2499, dur:'60 min',  img:'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&auto=format&fit=crop&q=80', desc:'Advanced hydration, exfoliation & extraction. Instant radiant glow guaranteed.' },
  { id:2, name:'Balayage & Colour',        cat:'hair',    price:1999, dur:'90 min',  img:'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&auto=format&fit=crop&q=80', desc:"Hand-painted balayage using premium L'Oréal Paris range for seamless results." },
  { id:3, name:'Complete Bridal Package',  cat:'bridal',  price:9999, dur:'Full Day',img:'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&auto=format&fit=crop&q=80', desc:'Airbrush makeup, bridal hair, saree draping, mehendi & 3 pre-bridal sessions.' },
  { id:4, name:'3D Gel Nail Art',          cat:'nails',   price:899,  dur:'75 min',  img:'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&auto=format&fit=crop&q=80', desc:'Intricate 3D designs, gel extensions and chrome finishes. Lasts up to 4 weeks.' },
  { id:5, name:'Aromatic Body Spa',        cat:'body',    price:1499, dur:'120 min', img:'https://images.unsplash.com/photo-1519415387722-a1c3bbef716c?w=400&auto=format&fit=crop&q=80', desc:'Full body polish, warm oil massage and exfoliation ritual for silky skin.' },
  { id:6, name:'HD & Airbrush Makeup',     cat:'makeup',  price:1999, dur:'90 min',  img:'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400&auto=format&fit=crop&q=80', desc:'Camera-ready HD and airbrush makeup for parties, events and photoshoots.' },
];

const TEAM = [
  { name:'Priya Kapoor',  role:'Bridal Artist & Founder', spec:'Airbrush & HD Makeup',      img:'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&auto=format&fit=crop&q=80' },
  { name:'Sneha Menon',   role:'Senior Hair Stylist',      spec:'Balayage & Colour Expert',   img:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80' },
  { name:'Lakshmi Nair',  role:'Nail Art Specialist',      spec:'3D & Gel Extensions',        img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80' },
  { name:'Divya Sharma',  role:'Skincare Therapist',       spec:'Organic & Anti-Aging',       img:'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&auto=format&fit=crop&q=80' },
];

const TESTIS = [
  { text:'My bridal look exceeded everything I had imagined. Priya understood my vision instantly and made me feel like the most beautiful version of myself.', name:'Ananya Reddy',   role:'Bride, December 2024', img:'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop&q=80' },
  { text:'The HydraFacial left my skin glowing for weeks. The ambience is divine and the team genuinely cares. Pink Rose is my forever beauty home.',           name:'Meera Krishnan', role:'Regular Client',       img:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80' },
  { text:"Lakshmi's 3D floral nail art was beyond stunning. Three weeks in and they still look perfect. The level of artistry here is truly extraordinary.",    name:'Priya Nair',     role:'Nail Art Client',      img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80' },
];

const BENTO_DATA = [
  { img:'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=700&auto=format&fit=crop&q=80', label:'Bridal Couture' },
  { img:'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500&auto=format&fit=crop&q=80', label:'Hair Artistry'  },
  { img:'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=500&auto=format&fit=crop&q=80', label:'Nail Studio'    },
  { img:'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=500&auto=format&fit=crop&q=80', label:'Glow Facial'   },
  { img:'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=700&auto=format&fit=crop&q=80', label:'Bridal Suite'  },
];

const GALLERY_DATA = [
  { cat:'bridal', img:'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=500&auto=format&fit=crop&q=80', label:'Bridal Couture'  },
  { cat:'hair',   img:'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500&auto=format&fit=crop&q=80', label:'Balayage Magic'  },
  { cat:'nails',  img:'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=500&auto=format&fit=crop&q=80', label:'3D Nail Art'      },
  { cat:'facial', img:'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=500&auto=format&fit=crop&q=80', label:'Glow Facial'      },
  { cat:'makeup', img:'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=500&auto=format&fit=crop&q=80', label:'Reception Glam'  },
  { cat:'bridal', img:'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=500&auto=format&fit=crop&q=80', label:'Bridal Portrait'  },
  { cat:'spa',    img:'https://images.unsplash.com/photo-1519415387722-a1c3bbef716c?w=500&auto=format&fit=crop&q=80', label:'Spa Ritual'       },
  { cat:'nails',  img:'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=300&auto=format&fit=crop&q=80', label:'Chrome Nails'     },
  { cat:'hair',   img:'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=300&auto=format&fit=crop&q=80', label:'Updo Styling'     },
];
