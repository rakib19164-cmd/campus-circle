// CampusCircle - Initial Seed Data & Storage Helper (Realistic Campus Marketplace Data)
const DATA_VERSION = "2.3";

const initialProducts = [
  {
    id: "prod-1",
    title: "Casio FX-991CW ClassWiz Scientific Calculator (Latest Model)",
    category: "electronics",
    price: 1350,
    originalPrice: 1950,
    condition: "Like New",
    campus: "Dhaka University (Curzon Hall / Shahidullah Hall)",
    department: "Applied Chemistry & Chem Eng.",
    sellerName: "Tanvir Ahmed",
    sellerPhone: "+880 1712-345678",
    sellerEmail: "tanvir.du@gmail.com",
    sellerYear: "3rd Year",
    date: "1 hour ago",
    semesterUsed: "Used for 1 semester in MAT102 & Physics",
    reasonForSale: "Finished engineering math course, no longer required",
    handoverSpot: "Curzon Hall Science Library or Shahidullah Hall Gate",
    checklist: [
      "Original hard slide-on case included",
      "Scratchless high-res display with QR code support",
      "Fresh Maxell Japan battery installed",
      "100% authentic with Casio hologram sticker"
    ],
    description: "Original Casio FX-991CW ClassWiz purchased from Nilkhet Central Book Store. Used carefully for one semester in Engineering Mathematics. Comes with original protective hard case and manual. 100% scratchless screen and all buttons give crisp tactile response.",
    image: "https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=800&q=80",
    badge: "Verified Student"
  },
  {
    id: "prod-2",
    title: "Thomas' Calculus (14th Metric Early Transcendentals Hardcover)",
    category: "books",
    price: 520,
    originalPrice: 1150,
    condition: "Like New",
    campus: "BUET (Titumir Hall / Central Library)",
    department: "Mechanical Engineering",
    sellerName: "Nahidul Islam",
    sellerPhone: "+880 1819-234567",
    sellerEmail: "nahid.me@buet.ac.bd",
    sellerYear: "2nd Year",
    date: "3 hours ago",
    semesterUsed: "2 Semesters (Math 141 & Math 143)",
    reasonForSale: "Cleared calculus sequence",
    handoverSpot: "BUET Central Library ground floor or Cafeteria",
    checklist: [
      "Original Pearson metric student edition",
      "All 1200+ pages intact, zero missing sheets",
      "Only minimal pencil notes in integration chapters",
      "Includes laminated calculus formula bookmark"
    ],
    description: "Standard syllabus textbook for University Calculus I & II. Original international student metric edition. No torn or loose pages, binding is tight as new. Minimal pencil underlining only on practice problems. Essential for engineering fundamentals.",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
    badge: "Bestseller"
  },
  {
    id: "prod-3",
    title: "Hero Sprint Pro 21-Speed Mountain Bike with Dual Disc Brakes",
    category: "cycles",
    price: 5200,
    originalPrice: 10500,
    condition: "Good",
    campus: "Jahangirnagar University (Al-Beruni Hall)",
    department: "Economics",
    sellerName: "Sabbir Hossain",
    sellerPhone: "+880 1911-876543",
    sellerEmail: "sabbir.ju@gmail.com",
    sellerYear: "4th Year (Graduating)",
    date: "Yesterday",
    semesterUsed: "Used for 1.5 years inside campus commuting",
    reasonForSale: "Graduating this semester and relocating back home",
    handoverSpot: "JU Dairy Gate / Central Field",
    checklist: [
      "Shimano Tourney 21-speed thumb shifters",
      "Dual mechanical disc brakes with fresh brake pads",
      "Front suspension fork (absorbs campus potholes)",
      "Heavy-duty combination wire lock & mudguards included free"
    ],
    description: "Sturdy mountain bicycle used strictly inside Jahangirnagar University campus for commuting between dorm and faculty. Chain cleaned and lubricated regularly. Tires have 80% tread remaining. Giving away my steel combination lock and LED front safety light with it.",
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80",
    badge: "Urgent Sale"
  },
  {
    id: "prod-4",
    title: "Philips Rechargeable LED Desk Lamp with 3 Dimming Color Modes",
    category: "hostel",
    price: 650,
    originalPrice: 1350,
    condition: "Like New",
    campus: "North South University (Bashundhara R/A / Gate 8)",
    department: "BBA (Finance)",
    sellerName: "Tasnim Zahan",
    sellerPhone: "+880 1610-987654",
    sellerEmail: "tasnim.zahan@northsouth.edu",
    sellerYear: "3rd Year",
    date: "2 days ago",
    semesterUsed: "Used during midterm & final exam weeks only",
    reasonForSale: "Moved to a single room with built-in desk lights",
    handoverSpot: "NSU Library Plaza or Bashundhara Gate 2",
    checklist: [
      "Warm White, Cool White & Natural daylight modes",
      "Touch-sensitive brightness slider",
      "Built-in 2400mAh battery (5.5 hrs backup in load shedding)",
      "Type-C USB charging cable included"
    ],
    description: "Eye-care anti-glare study lamp with flexible gooseneck. Never flickers and protects eyes during marathon study sessions. Great for dorm rooms when roommates are sleeping. Battery backup is solid.",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
    badge: "Hostel Must-Have"
  },
  {
    id: "prod-5",
    title: "Omega Engineering Mini-Drafter, Imperial Board & Drawing Set",
    category: "stationery",
    price: 750,
    originalPrice: 1650,
    condition: "Good",
    campus: "Ahsanullah Univ of Science & Tech (AUST, Tejgaon)",
    department: "Civil Engineering",
    sellerName: "Mehedi Hasan",
    sellerPhone: "+880 1722-112233",
    sellerEmail: "mehedi.aust@gmail.com",
    sellerYear: "2nd Year",
    date: "3 days ago",
    semesterUsed: "Used for 1st Year Engineering Drawing Lab (CE 100)",
    reasonForSale: "Completed basic drawing course",
    handoverSpot: "AUST Main Gate or Student Cafeteria",
    checklist: [
      "Precision brass pivot mechanism with zero wobble",
      "Steel clamp fits desks up to 2.5 inches thick",
      "Includes waterproof vinyl carrying bag with shoulder strap",
      "Bonus: T-square, sheet holder clips & Koh-I-Noor set square set"
    ],
    description: "Complete 1st year engineering drawing package. The drafter arms move smoothly and clamp securely with no play. Board is clean with zero dents. Saves you from spending double on brand new stationery at university shops.",
    image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=800&q=80",
    badge: "Complete Set"
  },
  {
    id: "prod-6",
    title: "Prestige 1.5L Stainless Steel Rapid Multi-Cook Electric Kettle",
    category: "hostel",
    price: 680,
    originalPrice: 1400,
    condition: "Good",
    campus: "BRAC University (Merul Badda Campus)",
    department: "Computer Science",
    sellerName: "Farhan Tanvir",
    sellerPhone: "+880 1733-445566",
    sellerEmail: "farhan.bracu@gmail.com",
    sellerYear: "3rd Year",
    date: "4 days ago",
    semesterUsed: "Used for 1 year in hostel",
    reasonForSale: "Hostel management installed boiling water dispenser",
    handoverSpot: "BRAC University Gate 1 / Merul Badda",
    checklist: [
      "Food-grade 304 stainless steel interior",
      "1500 Watt rapid boil (heats 1.5L in 3 mins)",
      "Automatic dry-boil safety cut-off",
      "Clean interior with zero lime scaling"
    ],
    description: "Essential appliance for university students living in dorms/messes. Perfect for late-night Maggi noodles, boiling eggs, coffee, green tea, and warm drinking water during winter. Tested and works 100% safely.",
    image: "https://images.unsplash.com/photo-1585837575652-267c041d77d4?auto=format&fit=crop&w=800&q=80",
    badge: "Student Fav"
  },
  {
    id: "prod-7",
    title: "Logitech MX Master 2S Wireless Ergonomic Mouse (Graphite)",
    category: "electronics",
    price: 2400,
    originalPrice: 4800,
    condition: "Like New",
    campus: "AIUB (Kuratoli Campus, Building D)",
    department: "Software Engineering",
    sellerName: "Nafis Imtiaz",
    sellerPhone: "+880 1755-667788",
    sellerEmail: "nafis.aiub@gmail.com",
    sellerYear: "4th Year",
    date: "5 days ago",
    semesterUsed: "Used for coding & UI design projects",
    reasonForSale: "Upgraded to MX Master 3S",
    handoverSpot: "AIUB Campus Cafe or Kuratoli Gate",
    checklist: [
      "Dual connectivity: Bluetooth + Logitech Unifying USB receiver",
      "Hyper-fast adaptive scrolling wheel & thumb wheel",
      "Multi-computer Flow technology (cross-screen copy-paste)",
      "Rechargeable battery lasts up to 70 days on one charge"
    ],
    description: "The gold standard mouse for programmers, data science students, and designers. Zero wrist strain during 8-hour coding assignments. Mouse glides smoothly, sensor works on glass tables, buttons are responsive.",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80",
    badge: "Top Tech"
  },
  {
    id: "prod-8",
    title: "Sony WH-1000XM4 Active Noise Cancelling Wireless Headphones",
    category: "electronics",
    price: 9500,
    originalPrice: 22000,
    condition: "Good",
    campus: "University of Chittagong (Social Science Faculty)",
    department: "Law",
    sellerName: "Ayman Mahmud",
    sellerPhone: "+880 1844-990011",
    sellerEmail: "ayman.cu@gmail.com",
    sellerYear: "Master's Student",
    date: "6 days ago",
    semesterUsed: "Used for studying in loud library/canteen environments",
    reasonForSale: "Bought Apple AirPods Pro for compact travel",
    handoverSpot: "CU Station / Zero Point",
    checklist: [
      "Industry-leading Active Noise Cancellation (blocks all ambient noise)",
      "30-hour battery life with USB Type-C quick charging",
      "Touch sensor controls & wear detection auto-pause",
      "Original travel case, airplane adapter & aux cord included"
    ],
    description: "Best headphone for studying in busy dorms or libraries. Blocks out chatter and cafeteria noise completely. Ear pads are clean and sanitized. Sound quality and microphone clarity for online classes are top notch.",
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80",
    badge: "Premium Audio"
  }
];

const initialRequests = [
  {
    id: "req-1",
    title: "Looking for Thomas' Calculus (14th Metric Edition)",
    category: "books",
    budget: "350 - 500 BDT",
    studentName: "Adnan Sami",
    department: "Math 101",
    campus: "Dhaka University (Curzon Hall / Library)",
    date: "2 hours ago",
    urgency: "High",
    note: "Need it for mid-term preparation this weekend. Can pick up from library anytime."
  },
  {
    id: "req-2",
    title: "Need Table Fan / Mini Cooler for Hostel Room",
    category: "hostel",
    budget: "600 - 900 BDT",
    studentName: "Shakil Ahmed",
    department: "ECE",
    campus: "BUET (Shahidullah Hall area)",
    date: "Yesterday",
    urgency: "Medium",
    note: "Looking for a quiet working table fan. Room is facing south and getting warm."
  },
  {
    id: "req-3",
    title: "Looking for Bicycle Air Pump & Cable Lock",
    category: "cycles",
    budget: "200 - 300 BDT",
    studentName: "Zahid Karim",
    department: "IPE",
    campus: "Jahangirnagar University Gate",
    date: "2 days ago",
    urgency: "Low",
    note: "Anyone selling an old cycle pump? Can collect at evening tea stall."
  }
];

// Helper functions for LocalStorage
function getStoredProducts() {
  const version = localStorage.getItem("campuscircle_version");
  if (version !== DATA_VERSION) {
    localStorage.setItem("campuscircle_version", DATA_VERSION);
    localStorage.setItem("campuscircle_products", JSON.stringify(initialProducts));
    return initialProducts;
  }
  const data = localStorage.getItem("campuscircle_products");
  if (!data) {
    localStorage.setItem("campuscircle_products", JSON.stringify(initialProducts));
    return initialProducts;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return initialProducts;
  }
}

function saveProductToStorage(newProduct) {
  const products = getStoredProducts();
  products.unshift(newProduct);
  localStorage.setItem("campuscircle_products", JSON.stringify(products));
  return products;
}

function getStoredRequests() {
  const data = localStorage.getItem("campuscircle_requests");
  if (!data) {
    localStorage.setItem("campuscircle_requests", JSON.stringify(initialRequests));
    return initialRequests;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return initialRequests;
  }
}

function saveRequestToStorage(newReq) {
  const requests = getStoredRequests();
  requests.unshift(newReq);
  localStorage.setItem("campuscircle_requests", JSON.stringify(requests));
  return requests;
}

function getFavorites() {
  const data = localStorage.getItem("campuscircle_favorites");
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch (e) {
    return [];
  }
}

function toggleFavoriteStorage(productId) {
  let favs = getFavorites();
  if (favs.includes(productId)) {
    favs = favs.filter(id => id !== productId);
  } else {
    favs.push(productId);
  }
  localStorage.setItem("campuscircle_favorites", JSON.stringify(favs));
  return favs;
}

const initialDonations = [
  {
    id: "don-1",
    title: "Thomas' Calculus (12th Edition) + Complete Solution Guide",
    category: "books",
    condition: "Good",
    campus: "Dhaka University (Curzon Hall / Library)",
    department: "Applied Mathematics",
    donorName: "Sohanur Rahman",
    donorYear: "Final Year Senior",
    donorPhone: "+880 1711-223344",
    date: "Today",
    handoverSpot: "Curzon Hall Science Library ground floor",
    note: "Passed my university math courses! Giving away 100% free to any junior student who needs it.",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
    status: "Available"
  },
  {
    id: "don-2",
    title: "Engineering Drafter, T-Square & Drawing Sheet Folder",
    category: "stationery",
    condition: "Good",
    campus: "BUET (Titumir Hall)",
    department: "Civil Engineering",
    donorName: "Arif Chowdhury",
    donorYear: "4th Year",
    donorPhone: "+880 1812-334455",
    date: "Yesterday",
    handoverSpot: "BUET Central Cafeteria",
    note: "Completed drawing lab courses. Free for any 1st year engineering fresher joining the department.",
    image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=800&q=80",
    status: "Available"
  },
  {
    id: "don-3",
    title: "White Chemistry Lab Coat (Size L, Cotton) + Safety Goggles",
    category: "stationery",
    condition: "Like New",
    campus: "Jahangirnagar University (Science Faculty)",
    department: "Pharmacy",
    donorName: "Sabrina Yasmin",
    donorYear: "Graduate",
    donorPhone: "+880 1913-445566",
    date: "2 days ago",
    handoverSpot: "JU Central Library Gate",
    note: "Washed and ironed white cotton lab coat. Handing over free to any student starting lab sessions.",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
    status: "Available"
  },
  {
    id: "don-4",
    title: "Casio fx-991MS Scientific Calculator with Slide Case",
    category: "electronics",
    condition: "Good",
    campus: "North South University (Bashundhara)",
    department: "ECE",
    donorName: "Mahir Faisal",
    donorYear: "Alumni",
    donorPhone: "+880 1614-556677",
    date: "3 days ago",
    handoverSpot: "NSU Gate 8 Plaza",
    note: "Graduated and clearing extra desk gear. Working perfectly with fresh battery. Free for students in need.",
    image: "https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=800&q=80",
    status: "Available"
  }
];

function getStoredDonations() {
  const data = localStorage.getItem("campuscircle_donations");
  if (!data) {
    localStorage.setItem("campuscircle_donations", JSON.stringify(initialDonations));
    return initialDonations;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return initialDonations;
  }
}

function saveDonationToStorage(newDonation) {
  const donations = getStoredDonations();
  donations.unshift(newDonation);
  localStorage.setItem("campuscircle_donations", JSON.stringify(donations));
  return donations;
}

function getStoredDonationRequests() {
  const data = localStorage.getItem("campuscircle_donation_requests");
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch (e) {
    return [];
  }
}

function saveDonationRequestToStorage(reqData) {
  const list = getStoredDonationRequests();
  list.unshift(reqData);
  localStorage.setItem("campuscircle_donation_requests", JSON.stringify(list));
  return list;
}

// Student User Authentication Storage Helpers
const seedUsers = [
  {
    id: "usr-1",
    name: "Md. Rakibul Hasan",
    email: "rakib@campus.edu",
    phone: "01712345678",
    campus: "Dhaka University",
    department: "Computer Science, 3rd Year",
    studentId: "2021CS042",
    role: "student",
    password: "password123"
  },
  {
    id: "usr-admin",
    name: "CampusCircle Admin",
    email: "admin@campuscircle.edu",
    phone: "01700000000",
    campus: "All Campuses",
    department: "Moderation Team",
    studentId: "ADMIN-01",
    role: "admin",
    password: "admin123"
  }
];

function getRegisteredUsers() {
  const data = localStorage.getItem("campuscircle_users");
  if (!data) {
    localStorage.setItem("campuscircle_users", JSON.stringify(seedUsers));
    return seedUsers;
  }
  try {
    const parsed = JSON.parse(data);
    // Ensure default admin account always exists for dashboard access
    if (!parsed.some(u => u.role === "admin")) {
      parsed.push(seedUsers[1]);
      localStorage.setItem("campuscircle_users", JSON.stringify(parsed));
    }
    return parsed;
  } catch (e) {
    return seedUsers;
  }
}

// ==========================================================================
// Admin Approval Status Helpers
// ==========================================================================
function updateProductStatus(productId, newStatus) {
  let products = getStoredProducts();
  if (newStatus === "delete") {
    products = products.filter(p => p.id !== productId);
  } else {
    products = products.map(p => {
      if (p.id === productId) {
        return {
          ...p,
          status: newStatus,
          date: newStatus === "approved" && p.date === "Pending Review" ? "Just now" : p.date
        };
      }
      return p;
    });
  }
  localStorage.setItem("campuscircle_products", JSON.stringify(products));
  return products;
}

function updateRequestStatus(reqId, newStatus) {
  let requests = getStoredRequests();
  if (newStatus === "delete") {
    requests = requests.filter(r => r.id !== reqId);
  } else {
    requests = requests.map(r => {
      if (r.id === reqId) {
        return {
          ...r,
          status: newStatus,
          date: newStatus === "approved" && r.date === "Pending Review" ? "Just now" : r.date
        };
      }
      return r;
    });
  }
  localStorage.setItem("campuscircle_requests", JSON.stringify(requests));
  return requests;
}

function updateDonationRequestStatus(reqId, newStatus) {
  let list = getStoredDonationRequests();
  if (newStatus === "delete") {
    list = list.filter(d => d.id !== reqId);
  } else {
    list = list.map(d => (d.id === reqId ? { ...d, status: newStatus } : d));
  }
  localStorage.setItem("campuscircle_donation_requests", JSON.stringify(list));
  return list;
}

function getPendingCount() {
  const pendingProducts = getStoredProducts().filter(p => p.status === "pending").length;
  const pendingRequests = getStoredRequests().filter(r => r.status === "pending").length;
  const pendingDonReqs = getStoredDonationRequests().filter(d => d.status === "pending").length;
  return pendingProducts + pendingRequests + pendingDonReqs;
}

function registerNewUser(userData) {
  const users = getRegisteredUsers();
  users.push(userData);
  localStorage.setItem("campuscircle_users", JSON.stringify(users));
  return userData;
}

function getCurrentUser() {
  const data = localStorage.getItem("campuscircle_current_user");
  if (!data) return null;
  try {
    return JSON.parse(data);
  } catch (e) {
    return null;
  }
}

function setCurrentUser(user) {
  localStorage.setItem("campuscircle_current_user", JSON.stringify(user));
}

function logoutCurrentUser() {
  localStorage.removeItem("campuscircle_current_user");
}
