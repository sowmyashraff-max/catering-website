/* app.js - Homemade Food Catering Website JavaScript */

// Global State
let cart = [];
let selectedDate = null; // Format: "YYYY-MM-DD"
let activeCategoryFilter = "all";
let modalSelectedQty = 1;
let modalSelectedItem = null;
let modalSelectedDate = null;

// Mock Database representing food menu items
const foodDatabase = {
  // Daily meals categories
  daily: [
    {
      id: "d1",
      name: "Homestyle Veg Thali",
      description: "A comforting daily meal featuring yellow dal tadka, green beans potato sabzi, steamed basmati rice, 3 hand-rolled phulka rotis, and fresh cucumber raita.",
      price: 150,
      spice: 2, // Medium
      isVeg: true,
      allergens: ["Gluten", "Dairy"],
      category: "lunch",
      image: "images/hero_indian_feast.jpg"
    },
    {
      id: "d2",
      name: "Paneer Butter Masala Meal",
      description: "Rich, creamy paneer cubes cooked in tomato-cashew gravy. Served with organic jeera rice, 2 butter phulkas, and vinegar onions.",
      price: 180,
      spice: 2,
      isVeg: true,
      allergens: ["Dairy", "Nuts", "Gluten"],
      category: "lunch",
      image: "images/featured_curry.jpg"
    },
    {
      id: "d3",
      name: "Dhaba Chicken Curry Meal",
      description: "Succulent chicken drumsticks simmered in aromatic onion-tomato curry. Served with steamed rice, 3 soft rotis, and lemon wedges.",
      price: 210,
      spice: 3, // Spicy
      isVeg: false,
      allergens: ["Gluten"],
      category: "dinner",
      image: "images/featured_curry.jpg"
    },
    {
      id: "d4",
      name: "Traditional Aloo Paratha Plate",
      description: "2 large golden-griddled whole wheat flatbreads stuffed with spiced mashed potatoes. Served with fresh white butter, pickle, and plain yogurt.",
      price: 110,
      spice: 2,
      isVeg: true,
      allergens: ["Gluten", "Dairy"],
      category: "breakfast",
      image: "images/hero_indian_feast.jpg"
    },
    {
      id: "d5",
      name: "Indori Poha & Jalebi Special",
      description: "Light flaked rice cooked with mustard seeds, turmeric, and peanuts, topped with sev and pomegranate, accompanied by 2 hot crispy jalebis.",
      price: 90,
      spice: 1, // Mild
      isVeg: true,
      allergens: ["Nuts", "Gluten"],
      category: "breakfast",
      image: "images/snacks_samosa.jpg"
    },
    {
      id: "d6",
      name: "Gujarati Kadhi Chawal Meal",
      description: "Sweet and tangy chickpea yogurt soup tempered with cloves and curry leaves, served with hot aromatic khichdi, papad, and garlic dry chutney.",
      price: 130,
      spice: 1,
      isVeg: true,
      allergens: ["Dairy"],
      category: "dinner",
      image: "images/hero_indian_feast.jpg"
    },
    {
      id: "d7",
      name: "Mutton Rogan Josh Thali",
      description: "Premium slow-cooked mutton in yogurt-saffron gravy, seasoned with Kashmiri red chillies. Served with saffron rice and 2 garlic naans.",
      price: 260,
      spice: 3,
      isVeg: false,
      allergens: ["Gluten", "Dairy"],
      category: "specials",
      image: "images/featured_curry.jpg"
    },
    {
      id: "d8",
      name: "Jackfruit Dum Biryani Pack",
      description: "Fragrant basmati rice layered with spiced tender raw jackfruit (Kathal) and caramelized onions, cooked on slow dum heat. Served with salan.",
      price: 190,
      spice: 2,
      isVeg: true,
      allergens: ["Dairy"],
      category: "specials",
      image: "images/hero_indian_feast.jpg"
    }
  ],
  // Snacks category
  snacks: [
    {
      id: "s1",
      name: "Chekalu (Crispy Rice Crackers) - 250g",
      description: "Traditional savory rice flour crackers made with split chana dal, green chillies, fresh curry leaves, and a touch of ginger. Ultra-crispy and light.",
      price: 90,
      spice: 2,
      isVeg: true,
      allergens: [],
      category: "snacks",
      image: "images/snacks_chekkalu.jpg"
    },
    {
      id: "s2",
      name: "Murukulu (Chakli) - 250g",
      description: "Classic South Indian savory loops prepared with rice flour and roasted gram flour, flavored with carom seeds (ajwain) and white sesame seeds.",
      price: 80,
      spice: 1,
      isVeg: true,
      allergens: [],
      category: "snacks",
      image: "images/snacks_murukulu.jpg"
    },
    {
      id: "s3",
      name: "Healthy Dry Fruit Laddu (6 pcs)",
      description: "Nutritious sweet balls packed with premium dates, dried figs, almonds, cashews, and pistachios, bound together with pure cow ghee. Zero added sugar.",
      price: 180,
      spice: 1,
      isVeg: true,
      allergens: ["Nuts", "Dairy"],
      category: "snacks",
      image: "https://images.unsplash.com/photo-1601356616077-6957288f7695?w=600&auto=format&fit=crop&q=60"
    }
  ],
  // Pickles category
  pickles: [
    {
      id: "p1",
      name: "Spicy Andhra Mango Pickle (Avakaya) - 250g",
      description: "Classic sour raw green mango cubes pickled with fresh mustard powder, red chili powder, and pure cold-pressed sesame oil. Aged to perfection.",
      price: 140,
      spice: 3,
      isVeg: true,
      allergens: [],
      category: "pickles",
      image: "images/traditional_pickles.jpg"
    },
    {
      id: "p2",
      name: "Gourmet Chicken Pickle (Boneless) - 250g",
      description: "Andhra-style spiced boneless chicken chunks fried crisp, then tossed in a rich ginger-garlic paste and traditional pickling spice blend.",
      price: 240,
      spice: 3,
      isVeg: false,
      allergens: [],
      category: "pickles",
      image: "images/featured_curry.jpg"
    },
    {
      id: "p3",
      name: "Tangy Tomato Pickle - 250g",
      description: "Sun-ripened tomatoes slow-simmered with tamarind pulp, tempered with split mustard seeds, red chillies, garlic, and hot sesame oil.",
      price: 120,
      spice: 2,
      isVeg: true,
      allergens: [],
      category: "pickles",
      image: "images/traditional_pickles.jpg"
    }
  ]
};

// Testimonials data
const testimonialsDatabase = [
  {
    name: "Sandeep Kumar",
    role: "Software Architect",
    rating: 5,
    text: "Lunchbytes' everyday thali subscription is a lifesaver. The food tastes exactly like my mom's cooking—not greasy at all, very clean ingredients, and the packaging is excellent.",
    avatar: "SK"
  },
  {
    name: "Meera Patel",
    role: "Mother of Two",
    rating: 5,
    text: "We ordered their event catering for my daughter's first birthday party (50 guests). Everyone raved about the Paneer Butter Masala and Samosas. Safe, hygienic, and highly professional service!",
    avatar: "MP"
  },
  {
    name: "Rohan Sharma",
    role: "Corporate Lead",
    rating: 5,
    text: "The Mango Pickle is outstanding! It has that classic grandmother's recipe taste with authentic mustard oil aroma. Highly recommend their daily meals too.",
    avatar: "RS"
  },
  {
    name: "Kiran Rao",
    role: "Freelance Designer",
    rating: 4,
    text: "I love the scheduled date feature. I plan my week's meals every Sunday and don't have to worry about lunch. The delivery is always right on time, hot and fresh.",
    avatar: "KR"
  },
  {
    name: "Aarti Deshmukh",
    role: "Homemaker",
    rating: 5,
    text: "Their winter Gajar Gobbi Shalgam pickle took me straight back to my childhood. Highly hygienic cooking, properly packaged, and sweet-spicy balanced flavor.",
    avatar: "AD"
  },
  {
    name: "Vikram Sen",
    role: "Office Admin Manager",
    rating: 5,
    text: "We set up weekly office lunch boxes for our core staff of 20 people. Lunchbytes is always responsive, customizable, and exceptionally hygienic.",
    avatar: "VS"
  }
];

// FAQ Database
const faqDatabase = [
  {
    question: "How far in advance do I need to place my orders?",
    answer: "For our Daily Menu meals, we recommend placing orders by 9:00 AM for Lunch delivery, and by 4:00 PM for Dinner delivery. Pre-orders for future days can be scheduled up to 7 days in advance."
  },
  {
    question: "Do you offer delivery? What are your delivery zones?",
    answer: "Yes, we deliver within an 8 km radius of our kitchen located in Indiranagar, covering Indiranagar, Domlur, Koramangala, and HSR Layout. Delivery is ₹30, which goes entirely to our local riders. Alternatively, you can select 'Self Pickup' at checkout to collect your meals for free."
  },
  {
    question: "Is the food prepared in a commercial establishment or home kitchen?",
    answer: "Our meals are prepared in a dedicated, state-licensed home kitchen. We strictly follow domestic hygienic guidelines: fresh local vegetables, standard cold-pressed vegetable oils, and zero added artificial stabilizers, color enhancers, or tasting salts (like MSG)."
  },
  {
    question: "Can I customize the spice levels of my dishes?",
    answer: "Our standard thalis are cooked with moderate spice levels (Level 2 out of 3) suitable for families. However, if you order event catering or bulk dishes, we can customize the spice profile (Mild, Medium, or Spicy) according to your taste preferences."
  },
  {
    question: "How do you handle dietary allergies or restrictions?",
    answer: "We clearly list potential allergens (such as Gluten, Dairy, or Nuts) on each food item's details card. Since we operate a kitchen handling wheat and dairy products, we cannot guarantee a completely allergen-free workspace, but we handle cross-contamination checks stringently."
  },
  {
    question: "What options do you offer for payments?",
    answer: "We support major secure payment methods: online UPI (Google Pay, PhonePe, Paytm), credit/debit cards (Visa, MasterCard, RuPay), and Cash on Delivery/Pickup."
  }
];

// Document Event Listeners
document.addEventListener("DOMContentLoaded", () => {
  initApp();
  
  // Page header scroll effect
  window.addEventListener("scroll", () => {
    const header = document.getElementById("header");
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // Mobile navigation trigger
  const hamburger = document.getElementById("hamburger-menu");
  const navLinks = document.getElementById("nav-links");
  
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    // Toggle hamburger icon animation states
    const spans = hamburger.querySelectorAll("span");
    spans.style = "";
    if (navLinks.classList.contains("active")) {
      spans[0].style.transform = "rotate(45deg) translate(5px, 5px)";
      spans[1].style.opacity = "0";
      spans[2].style.transform = "rotate(-45deg) translate(6px, -6px)";
    } else {
      spans[0].style.transform = "none";
      spans[1].style.opacity = "1";
      spans[2].style.transform = "none";
    }
  });

  // Shopping Cart Sidebar Toggles
  const cartToggleBtn = document.getElementById("cart-toggle-btn");
  const cartCloseBtn = document.getElementById("cart-close-btn");
  const cartSidebar = document.getElementById("cart-sidebar");
  
  cartToggleBtn.addEventListener("click", () => {
    cartSidebar.classList.add("active");
  });
  
  cartCloseBtn.addEventListener("click", () => {
    cartSidebar.classList.remove("active");
  });

  // Proceed to checkout button inside cart
  const cartCheckoutBtn = document.getElementById("cart-checkout-action-btn");
  cartCheckoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      showToast("Your basket is empty. Please add food items to checkout.", true);
      return;
    }
    cartSidebar.classList.remove("active");
    openCheckoutModal();
  });

  // Menu Category Filter Event Listeners
  const filterButtons = document.querySelectorAll("#menu-filters-bar .filter-tab-btn");
  filterButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      filterButtons.forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
      activeCategoryFilter = e.target.getAttribute("data-filter");
      renderDailyMenu();
    });
  });

  // Dynamic Product details modal Add-To-Cart listener
  const modalAddToCartBtn = document.getElementById("modal-add-to-cart-btn");
  modalAddToCartBtn.addEventListener("click", () => {
    if (modalSelectedItem) {
      addItemToCart(modalSelectedItem, modalSelectedDate, modalSelectedQty);
      closeProductModal();
    }
  });

  // Load router state on direct URL loads
  window.addEventListener("hashchange", handleRouting);
  handleRouting();
});

// App Initialization
function initApp() {
  generateCalendarDates();
  renderHomeSpecials();
  renderDailyMenu();
  renderSnacks();
  renderPickles();
  renderTestimonials();
  renderFAQs();
  updateCartUI();
}

// Client Side Router
function handleRouting() {
  const hash = window.location.hash.substring(1) || "home";
  navigateTo(hash, false);
}

function navigateTo(viewId, updateHash = true) {
  // Deactivate all views
  const views = document.querySelectorAll(".page-view");
  views.forEach(v => v.classList.remove("active"));

  // Deactivate all nav links
  const links = document.querySelectorAll(".nav-link");
  links.forEach(l => l.classList.remove("active"));

  // Activate specific view
  const targetView = document.getElementById(`${viewId}-view`);
  if (targetView) {
    targetView.classList.add("active");
  } else {
    document.getElementById("home-view").classList.add("active");
    viewId = "home";
  }

  // Highlight specific nav link
  const targetLink = Array.from(links).find(l => l.getAttribute("href") === `#${viewId}`);
  if (targetLink) {
    targetLink.classList.add("active");
  }

  // Update hash if requested
  if (updateHash) {
    window.location.hash = `#${viewId}`;
  }

  // Close mobile nav drawer
  const navLinks = document.getElementById("nav-links");
  if (navLinks.classList.contains("active")) {
    navLinks.classList.remove("active");
    const hamburger = document.getElementById("hamburger-menu");
    const spans = hamburger.querySelectorAll("span");
    spans[0].style.transform = "none";
    spans[1].style.opacity = "1";
    spans[2].style.transform = "none";
  }

  // Scroll to top smoothly
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Generate Calendar Dates (Next 7 Days)
function generateCalendarDates() {
  const daysSlider = document.getElementById("calendar-days-slider");
  daysSlider.innerHTML = "";
  
  const today = new Date();
  
  // Format current month & year for calendar title
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  document.getElementById("calendar-title-label").innerText = `${monthNames[today.getMonth()]} ${today.getFullYear()}`;
  
  const daysShort = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(today.getDate() + i);
    
    const dayName = daysShort[d.getDay()];
    const dateNum = d.getDate();
    
    // YYYY-MM-DD format key
    const yearStr = d.getFullYear();
    const monthStr = String(d.getMonth() + 1).padStart(2, '0');
    const dayStr = String(d.getDate()).padStart(2, '0');
    const dateString = `${yearStr}-${monthStr}-${dayStr}`;
    
    // Default select first date (Today)
    if (i === 0) {
      selectedDate = dateString;
    }
    
    const isToday = i === 0;
    
    const dayBtn = document.createElement("button");
    dayBtn.className = `calendar-day-btn ${isToday ? 'active' : ''}`;
    dayBtn.setAttribute("data-date", dateString);
    dayBtn.innerHTML = `
      <span class="day-name">${isToday ? 'Today' : dayName}</span>
      <span class="day-number">${dateNum}</span>
    `;
    
    dayBtn.addEventListener("click", (e) => {
      document.querySelectorAll(".calendar-day-btn").forEach(b => b.classList.remove("active"));
      // Handle bubble targets click
      const targetBtn = e.target.closest(".calendar-day-btn");
      targetBtn.classList.add("active");
      selectedDate = targetBtn.getAttribute("data-date");
      renderDailyMenu();
    });
    
    daysSlider.appendChild(dayBtn);
  }
}

// Helper to check food availability based on date
// Mock sold-out state: even dates have item index 3 sold out, odd dates have item 6 sold out for demonstration
function getFoodAvailability(item, dateString) {
  const dateDay = new Date(dateString).getDate();
  if (item.id === "d2" && dateDay % 3 === 0) {
    return { status: "Sold Out", isAvailable: false };
  }
  if (item.id === "d6" && dateDay % 2 === 0) {
    return { status: "Sold Out", isAvailable: false };
  }
  return { status: "Available", isAvailable: true };
}

// Render Featured Specials on Home Page (Pick 3 items)
function renderHomeSpecials() {
  const container = document.getElementById("home-specials-list");
  container.innerHTML = "";
  
  // Pick 3 representative daily items
  const specials = foodDatabase.daily.slice(0, 3);
  const todayStr = getTodayDateString();

  specials.forEach(item => {
    const avail = getFoodAvailability(item, todayStr);
    const card = createFoodCard(item, todayStr, avail);
    container.appendChild(card);
  });
}

// Render Daily Menu Items
function renderDailyMenu() {
  const container = document.getElementById("menu-items-list");
  container.innerHTML = "";
  
  if (!selectedDate) return;

  const items = foodDatabase.daily.filter(item => {
    // If it's a manually assigned item, it must match the selected date
    if (item.id.startsWith("manual-")) {
      const isForDate = foodDatabase.manualDates && 
                        foodDatabase.manualDates[selectedDate] && 
                        foodDatabase.manualDates[selectedDate].includes(item.id);
      if (!isForDate) return false;
    }
    
    // Also if it's an uploaded file dish, check if it's bound to a specific upload date
    if (item.id.startsWith("uploaded-")) {
      const isForDate = foodDatabase.manualDates && 
                        foodDatabase.manualDates[selectedDate] && 
                        foodDatabase.manualDates[selectedDate].includes(item.id);
      if (!isForDate) return false;
    }

    if (activeCategoryFilter === "all") return true;
    return item.category === activeCategoryFilter;
  });

  if (items.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 48px; color: var(--text-muted);">
        <p>No dishes listed in this category for the selected date.</p>
      </div>
    `;
    return;
  }

  items.forEach(item => {
    const avail = getFoodAvailability(item, selectedDate);
    const card = createFoodCard(item, selectedDate, avail);
    container.appendChild(card);
  });
}

// Render Snacks Page Items
function renderSnacks() {
  const container = document.getElementById("snacks-items-list");
  container.innerHTML = "";
  
  // Snacks are not date dependent, but are ordered for delivery on the current selected date
  foodDatabase.snacks.forEach(item => {
    const avail = { status: "Available", isAvailable: true };
    const card = createFoodCard(item, selectedDate, avail);
    container.appendChild(card);
  });
}

// Render Pickles Page Items
function renderPickles() {
  const container = document.getElementById("pickles-items-list");
  container.innerHTML = "";
  
  foodDatabase.pickles.forEach(item => {
    const avail = { status: "Available", isAvailable: true };
    const card = createFoodCard(item, selectedDate, avail);
    container.appendChild(card);
  });
}

// Food Card Generator
function createFoodCard(item, targetDate, availability) {
  const div = document.createElement("div");
  div.className = "food-card";
  
  const vegBadge = item.isVeg 
    ? `<span class="badge badge-veg">Veg</span>` 
    : `<span class="badge badge-nonveg">Non-Veg</span>`;
    
  let spiceStars = "";
  for (let i = 0; i < item.spice; i++) {
    spiceStars += "★";
  }

  const soldOutClass = !availability.isAvailable ? "sold-out" : "";
  const soldOutOverlay = !availability.isAvailable 
    ? `<div class="sold-out-overlay">Sold Out Today</div>` 
    : "";

  div.innerHTML = `
    <div class="food-card-img-container">
      ${soldOutOverlay}
      <img src="${item.image}" alt="${item.name}" class="food-card-img ${soldOutClass}">
      <div class="food-badge-container">
        ${vegBadge}
        <span class="badge badge-spice">${spiceStars} Spice</span>
      </div>
    </div>
    <div class="food-card-content">
      <div class="food-card-header">
        <h3 class="food-title" onclick="openProductModal('${item.id}', '${targetDate}')">${item.name}</h3>
        <span class="food-price">₹${item.price}</span>
      </div>
      <p class="food-desc">${item.description}</p>
      <div class="food-card-footer">
        <div class="spice-indicators">
          ${spiceStars}
        </div>
        ${availability.isAvailable 
          ? `<button class="btn btn-primary btn-sm flex-center" style="padding: 8px 16px; border-radius: 20px; font-size: 13px;" onclick="addItemToCart('${item.id}', '${targetDate}', 1)">
              <ion-icon name="add-circle-outline" style="font-size: 16px;"></ion-icon> Add
             </button>`
          : `<button class="btn btn-outline btn-sm" disabled style="padding: 8px 16px; border-radius: 20px; font-size: 13px; cursor: not-allowed; opacity: 0.6;">Sold Out</button>`
        }
      </div>
    </div>
  `;
  
  return div;
}

// Render Testimonials List
function renderTestimonials() {
  const homeContainer = document.getElementById("home-testimonials-list");
  const fullContainer = document.getElementById("full-testimonials-list");
  
  homeContainer.innerHTML = "";
  fullContainer.innerHTML = "";
  
  // Populate first 3 in home page
  testimonialsDatabase.slice(0, 3).forEach(test => {
    homeContainer.appendChild(createTestimonialCard(test));
  });

  // Populate all in full reviews tab
  testimonialsDatabase.forEach(test => {
    fullContainer.appendChild(createTestimonialCard(test));
  });
}

function createTestimonialCard(test) {
  const div = document.createElement("div");
  div.className = "testimonial-card";
  
  let stars = "";
  for (let i = 0; i < test.rating; i++) {
    stars += "★";
  }
  
  div.innerHTML = `
    <span class="testimonial-quote">“</span>
    <p class="testimonial-text">${test.text}</p>
    <div class="testimonial-rating">${stars}</div>
    <div class="testimonial-author">
      <div class="testimonial-avatar flex-center">${test.avatar}</div>
      <div>
        <h4 class="testimonial-author-name">${test.name}</h4>
        <span class="testimonial-author-role">${test.role}</span>
      </div>
    </div>
  `;
  return div;
}

// Render Collapsible FAQs
function renderFAQs() {
  const container = document.getElementById("faq-accordion-list");
  container.innerHTML = "";
  
  faqDatabase.forEach((faq, index) => {
    const item = document.createElement("div");
    item.className = "faq-item";
    item.innerHTML = `
      <div class="faq-question" onclick="toggleFaq(${index})">
        <h4>${faq.question}</h4>
        <span class="faq-toggle-icon"><ion-icon name="chevron-down-outline"></ion-icon></span>
      </div>
      <div class="faq-answer">
        <p>${faq.answer}</p>
      </div>
    `;
    container.appendChild(item);
  });
}

function toggleFaq(index) {
  const items = document.querySelectorAll(".faq-item");
  const isActive = items[index].classList.contains("active");
  
  // Close all FAQs
  items.forEach(item => item.classList.remove("active"));
  
  // Toggle current FAQ
  if (!isActive) {
    items[index].classList.add("active");
  }
}

// Toast Notifications handler
function showToast(message, isError = false) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `toast ${isError ? 'toast-error' : ''}`;
  
  const icon = isError ? 'alert-circle-outline' : 'checkmark-circle-outline';
  
  toast.innerHTML = `
    <ion-icon name="${icon}" style="font-size: 20px;"></ion-icon>
    <span>${message}</span>
  `;
  
  container.appendChild(toast);
  
  // Fade out and remove toast after 3 seconds
  setTimeout(() => {
    toast.style.animation = "toastIn 0.3s reverse forwards";
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

// Add Item to Shopping Cart
function addItemToCart(itemId, dateString, quantity) {
  // Find item details from DB
  let item = null;
  for (const cat in foodDatabase) {
    item = foodDatabase[cat].find(i => i.id === itemId);
    if (item) break;
  }
  
  if (!item) return;
  
  // Format date readable
  const readableDate = formatDateStringReadable(dateString);

  // Check if item is already in cart for that specific delivery date
  const cartIndex = cart.findIndex(c => c.item.id === itemId && c.date === dateString);
  
  if (cartIndex > -1) {
    cart[cartIndex].qty += quantity;
  } else {
    cart.push({
      item: item,
      date: dateString,
      qty: quantity
    });
  }
  
  updateCartUI();
  showToast(`Added ${quantity}x ${item.name} for ${readableDate} to basket!`);
}

// Remove Item from Cart
function removeCartItem(index) {
  const removedItemName = cart[index].item.name;
  cart.splice(index, 1);
  updateCartUI();
  showToast(`Removed ${removedItemName} from basket.`, true);
}

// Adjust Cart Item Quantity
function updateCartItemQty(index, qtyChange) {
  cart[index].qty += qtyChange;
  if (cart[index].qty <= 0) {
    removeCartItem(index);
  } else {
    updateCartUI();
  }
}

// Update Cart Sidebar GUI and Floating Counter
function updateCartUI() {
  const countLabel = document.getElementById("cart-count");
  const itemsContainer = document.getElementById("cart-items-container");
  const subtotalLabel = document.getElementById("cart-subtotal");
  const totalLabel = document.getElementById("cart-total");
  const summaryBlock = document.getElementById("cart-summary-block");
  const checkoutBtn = document.getElementById("cart-checkout-action-btn");
  
  // Update floating indicator count
  const totalQty = cart.reduce((sum, c) => sum + c.qty, 0);
  countLabel.innerText = totalQty;
  
  if (cart.length === 0) {
    itemsContainer.innerHTML = `
      <div class="empty-cart-view">
        <div class="empty-cart-icon"><ion-icon name="basket-outline"></ion-icon></div>
        <p>Your food basket is empty.<br>Select delicious items from our menu to start.</p>
        <button class="btn btn-outline" onclick="navigateTo('menu')">View Daily Menu</button>
      </div>
    `;
    summaryBlock.style.display = "none";
    return;
  }
  
  summaryBlock.style.display = "block";
  itemsContainer.innerHTML = "";
  
  let subtotal = 0;
  
  cart.forEach((c, index) => {
    const itemTotal = c.item.price * c.qty;
    subtotal += itemTotal;
    
    const itemDiv = document.createElement("div");
    itemDiv.className = "cart-item";
    itemDiv.innerHTML = `
      <img src="${c.item.image}" alt="${c.item.name}" class="cart-item-img">
      <div class="cart-item-info">
        <h4 class="cart-item-title">${c.item.name}</h4>
        <p class="cart-item-date">📅 Scheduled: ${formatDateStringReadable(c.date)}</p>
        <span class="cart-item-price">₹${c.item.price} each</span>
        <div class="cart-item-actions">
          <div class="quantity-control" style="transform: scale(0.85); transform-origin: left center;">
            <button class="qty-btn" onclick="updateCartItemQty(${index}, -1)">-</button>
            <span class="qty-val">${c.qty}</span>
            <button class="qty-btn" onclick="updateCartItemQty(${index}, 1)">+</button>
          </div>
          <button class="cart-item-remove" onclick="removeCartItem(${index})">Remove</button>
        </div>
      </div>
    `;
    itemsContainer.appendChild(itemDiv);
  });
  
  // Default delivery fee rules (₹30, or ₹0 if user toggles Pickup)
  const isDelivery = document.querySelector('input[name="checkout-method"]:checked')?.value !== "pickup";
  const deliveryFee = isDelivery ? 30 : 0;
  
  subtotalLabel.innerText = `₹${subtotal}`;
  document.getElementById("cart-delivery").innerText = `₹${deliveryFee}`;
  totalLabel.innerText = `₹${subtotal + deliveryFee}`;
}

// Product Details Modal Controls
function openProductModal(itemId, dateString) {
  let item = null;
  for (const cat in foodDatabase) {
    item = foodDatabase[cat].find(i => i.id === itemId);
    if (item) break;
  }
  
  if (!item) return;
  
  modalSelectedItem = item.id;
  modalSelectedDate = dateString || selectedDate;
  modalSelectedQty = 1;
  
  document.getElementById("modal-item-image").src = item.image;
  document.getElementById("modal-item-image").alt = item.name;
  document.getElementById("modal-item-title").innerText = item.name;
  document.getElementById("modal-item-price").innerText = `₹${item.price}`;
  document.getElementById("modal-item-description").innerText = item.description;
  
  let spiceText = "Mild";
  if (item.spice === 2) spiceText = "Medium";
  if (item.spice === 3) spiceText = "Spicy";
  document.getElementById("modal-item-spice").innerText = spiceText;
  
  document.getElementById("modal-item-allergens").innerText = item.allergens.length > 0 
    ? item.allergens.join(", ") 
    : "None";
    
  // Badges container
  const badgesContainer = document.getElementById("modal-item-badges");
  badgesContainer.innerHTML = "";
  
  const vegBadge = document.createElement("span");
  vegBadge.className = `badge ${item.isVeg ? 'badge-veg' : 'badge-nonveg'}`;
  vegBadge.innerText = item.isVeg ? "Veg" : "Non-Veg";
  badgesContainer.appendChild(vegBadge);
  
  // Availability setup
  const avail = getFoodAvailability(item, modalSelectedDate);
  const availLabel = document.getElementById("modal-item-availability");
  const modalAddBtn = document.getElementById("modal-add-to-cart-btn");
  
  if (avail.isAvailable) {
    availLabel.innerText = "Freshly Made to Order";
    availLabel.style.color = "#2E7D32";
    modalAddBtn.disabled = false;
    modalAddBtn.innerText = "Add to Basket";
    modalAddBtn.style.opacity = "1";
    modalAddBtn.style.cursor = "pointer";
  } else {
    availLabel.innerText = "Sold Out for Selected Date";
    availLabel.style.color = "#C62828";
    modalAddBtn.disabled = true;
    modalAddBtn.innerText = "Sold Out";
    modalAddBtn.style.opacity = "0.5";
    modalAddBtn.style.cursor = "not-allowed";
  }
  
  document.getElementById("modal-qty-counter").innerText = modalSelectedQty;
  document.getElementById("product-modal").classList.add("active");
}

function closeProductModal() {
  document.getElementById("product-modal").classList.remove("active");
  modalSelectedItem = null;
}

function adjustModalQty(delta) {
  modalSelectedQty += delta;
  if (modalSelectedQty < 1) modalSelectedQty = 1;
  document.getElementById("modal-qty-counter").innerText = modalSelectedQty;
}

// Secure Checkout Wizard Controls
function openCheckoutModal() {
  // Reset Wizard steps state
  document.querySelectorAll(".step-node").forEach((node, idx) => {
    node.className = `step-node ${idx === 0 ? 'active' : ''}`;
  });
  
  document.querySelectorAll(".checkout-step-panel").forEach((panel, idx) => {
    panel.className = `checkout-step-panel ${idx === 0 ? 'active' : ''}`;
  });
  
  // Set date field to the earliest date in basket, or selected date, minimum today
  const detailsForm = document.getElementById("checkout-details-form");
  detailsForm.reset();
  
  // Autofill checkout schedule dates based on cart item dates
  if (cart.length > 0) {
    document.getElementById("chk-date").value = cart[0].date;
  } else {
    document.getElementById("chk-date").value = getTodayDateString();
  }
  // Make date min equals today
  document.getElementById("chk-date").min = getTodayDateString();
  
  toggleCheckoutMethod('delivery');
  togglePaymentFields('upi');

  document.getElementById("checkout-modal-overlay").classList.add("active");
}

function closeCheckoutModal() {
  document.getElementById("checkout-modal-overlay").classList.remove("active");
}

function closeCheckoutModalAndReset() {
  cart = [];
  updateCartUI();
  closeCheckoutModal();
  navigateTo('home');
}

function toggleCheckoutMethod(method) {
  const addressGroup = document.getElementById("checkout-delivery-address-group");
  const addressInput = document.getElementById("chk-address");
  const deliveryLabel = document.getElementById("cart-delivery");
  const codTitle = document.getElementById("payment-cod-title");
  
  if (method === "pickup") {
    addressGroup.style.display = "none";
    addressInput.required = false;
    codTitle.innerText = "Cash on Pickup";
    showToast("Self Pickup selected. Delivery fee waived.");
  } else {
    addressGroup.style.display = "block";
    addressInput.required = true;
    codTitle.innerText = "Cash on Delivery (COD)";
  }
  
  updateCartUI();
}

function togglePaymentFields(method) {
  const upiDetails = document.getElementById("payment-upi-details");
  const upiInput = document.getElementById("chk-upi-id");
  const cardDetails = document.getElementById("payment-card-details");
  const cardInput = document.getElementById("chk-card-num");
  const expiryInput = document.getElementById("chk-card-expiry");
  const cvvInput = document.getElementById("chk-card-cvv");
  
  // Set required attributes dynamically to support native form validations
  if (method === "upi") {
    upiDetails.style.display = "block";
    upiInput.required = true;
    cardDetails.style.display = "none";
    cardInput.required = false;
    expiryInput.required = false;
    cvvInput.required = false;
  } else if (method === "card") {
    upiDetails.style.display = "none";
    upiInput.required = false;
    cardDetails.style.display = "block";
    cardInput.required = true;
    expiryInput.required = true;
    cvvInput.required = true;
  } else { // COD
    upiDetails.style.display = "none";
    upiInput.required = false;
    cardDetails.style.display = "none";
    cardInput.required = false;
    expiryInput.required = false;
    cvvInput.required = false;
  }
}

function progressCheckoutStep1(event) {
  event.preventDefault();
  
  // Move step indicators
  document.getElementById("step-node-1").className = "step-node completed";
  document.getElementById("step-node-2").className = "step-node active";
  
  document.getElementById("checkout-panel-1").className = "checkout-step-panel";
  document.getElementById("checkout-panel-2").className = "checkout-step-panel active";
}

function progressCheckoutStep2(event) {
  event.preventDefault();
  
  // Validate forms, compile receipt details
  const name = document.getElementById("chk-name").value;
  const phone = document.getElementById("chk-phone").value;
  const method = document.querySelector('input[name="checkout-method"]:checked').value;
  const address = method === "delivery" ? document.getElementById("chk-address").value : "Self Pickup (Indiranagar Kitchen)";
  const orderDate = document.getElementById("chk-date").value;
  const slotValue = document.getElementById("chk-time").value;
  
  let slotText = "Lunch (12:30 PM - 2:00 PM)";
  if (slotValue === "breakfast") slotText = "Breakfast (8:00 AM - 9:30 AM)";
  if (slotValue === "dinner") slotText = "Dinner (7:30 PM - 9:00 PM)";
  
  const paymentMethod = document.querySelector('input[name="checkout-payment"]:checked').value;
  let paymentText = "Cash on Delivery";
  if (paymentMethod === "upi") paymentText = `UPI (ID: ${document.getElementById("chk-upi-id").value})`;
  if (paymentMethod === "card") {
    const cardNum = document.getElementById("chk-card-num").value;
    paymentText = `Credit Card (ending in ...${cardNum.substring(cardNum.length - 4)})`;
  }

  // Calculate Subtotal & Total
  let subtotal = cart.reduce((sum, c) => sum + (c.item.price * c.qty), 0);
  const deliveryFee = method === "delivery" ? 30 : 0;
  const grandTotal = subtotal + deliveryFee;

  // Render Receipt details
  const receiptContainer = document.getElementById("receipt-details");
  
  // Generate random order ID
  const orderId = "ANN-" + Math.floor(100000 + Math.random() * 900000);
  
  let itemsListHtml = "";
  cart.forEach(c => {
    itemsListHtml += `
      <div class="receipt-row">
        <span>${c.qty}x ${c.item.name}</span>
        <span>₹${c.item.price * c.qty}</span>
      </div>
    `;
  });

  receiptContainer.innerHTML = `
    <div class="receipt-row" style="border-bottom: 2px solid var(--primary-green); font-weight: bold; padding-bottom: 8px;">
      <span>Order ID: ${orderId}</span>
      <span style="color: var(--accent-orange);">${method.toUpperCase()}</span>
    </div>
    <div class="receipt-row">
      <span>Customer Name:</span>
      <span>${name}</span>
    </div>
    <div class="receipt-row">
      <span>Contact Phone:</span>
      <span>${phone}</span>
    </div>
    <div class="receipt-row">
      <span>Destination:</span>
      <span style="text-align: right; max-width: 250px; font-size: 13px;">${address}</span>
    </div>
    <div class="receipt-row">
      <span>Delivery Schedule:</span>
      <span>${formatDateStringReadable(orderDate)} (${slotValue.toUpperCase()})</span>
    </div>
    <div class="receipt-row">
      <span>Payment Method:</span>
      <span>${paymentText}</span>
    </div>
    <div style="margin-top: 16px; font-weight: 600; font-size: 13px; color: var(--primary-green);">Items Ordered:</div>
    ${itemsListHtml}
    
    <div class="receipt-row" style="margin-top: 12px; border-top: 1px solid rgba(44,94,67,0.2); padding-top: 8px;">
      <span>Subtotal</span>
      <span>₹${subtotal}</span>
    </div>
    <div class="receipt-row">
      <span>Service/Delivery Fee</span>
      <span>₹${deliveryFee}</span>
    </div>
    <div class="receipt-row total">
      <span>Grand Total Paid</span>
      <span>₹${grandTotal}</span>
    </div>
  `;

  // Estimate Time updates
  const timeLabel = document.getElementById("estimated-time-label");
  if (method === "pickup") {
    timeLabel.innerText = "Estimated Pickup Ready: 25-30 Mins";
  } else {
    timeLabel.innerText = "Estimated Delivery Arrival: 45-50 Mins";
  }

  // Move step indicators
  document.getElementById("step-node-2").className = "step-node completed";
  document.getElementById("step-node-3").className = "step-node active";
  
  document.getElementById("checkout-panel-2").className = "checkout-step-panel";
  document.getElementById("checkout-panel-3").className = "checkout-step-panel active";
  
  showToast("Your order was securely placed successfully!");
}

function goBackCheckoutStep(stepNum) {
  // Step indicators reset
  if (stepNum === 1) {
    document.getElementById("step-node-1").className = "step-node active";
    document.getElementById("step-node-2").className = "step-node";
    
    document.getElementById("checkout-panel-1").className = "checkout-step-panel active";
    document.getElementById("checkout-panel-2").className = "checkout-step-panel";
  }
}

// Inquiry Form Handling
function handleCateringSubmit(event) {
  event.preventDefault();
  
  const name = document.getElementById("cat-name").value;
  const guests = document.getElementById("cat-guests").value;
  
  showToast(`Thank you ${name}! Catering inquiry for ${guests} guests sent successfully.`);
  document.getElementById("catering-inquiry-form").reset();
  
  // Auto navigate back home or show congratulations toast
  setTimeout(() => {
    navigateTo('home');
  }, 2500);
}

function handleContactSubmit(event) {
  event.preventDefault();
  
  const name = document.getElementById("con-name").value;
  
  showToast(`Thank you ${name}! Your message has been sent. We'll reply within 2 hours.`);
  document.getElementById("contact-message-form").reset();
}

// Legal/Terms Modal Display
function showTermsModal(type) {
  const overlay = document.getElementById("legal-modal-overlay");
  const content = document.getElementById("legal-modal-content");
  
  let title = "";
  let body = "";
  
  if (type === "privacy") {
    title = "Privacy Policy";
    body = `
      <h3>1. Information We Collect</h3>
      <p>We collect your name, email, phone number, and physical address solely for the purpose of completing online order delivery, communication, or event catering inquiries.</p>
      <h3>2. Data Security</h3>
      <p>We do not store your raw banking or credit card details on our local database. Payments are completed safely through sandboxed mock integrations, keeping your financial identities secure.</p>
      <h3>3. Cookies</h3>
      <p>We utilize standard browser local session storage to save items in your active shopping cart, avoiding shopping state loss during page refreshes.</p>
    `;
  } else if (type === "terms") {
    title = "Terms & Conditions";
    body = `
      <h3>1. Ordering Cutoffs</h3>
      <p>Daily meal lunch pre-orders close at 9:00 AM daily. Dinner pre-orders close at 4:00 PM. Pre-orders for future dates are processed 24 hours prior.</p>
      <h3>2. Delivery Responsibilities</h3>
      <p>Deliveries are delegated to local freelance courier riders. We are not responsible for delayed handovers caused by unpredictable weather, flash blockades, or local traffic grids.</p>
      <h3>3. Food Safety</h3>
      <p>Our foods are prepared fresh daily without chemical preservation. It is recommended to consume meals within 3 hours of arrival or store under refrigeration immediately.</p>
    `;
  } else if (type === "refund") {
    title = "Refund Policy";
    body = `
      <h3>1. Order Cancellations</h3>
      <p>Cancellations for standard daily meal orders must be processed at least 2 hours before the scheduled delivery slot. Late cancellations cannot be refunded.</p>
      <h3>2. Food Quality Issues</h3>
      <p>If you experience packaging leaks, incorrect items, or quality lapses, contact us via phone or WhatsApp immediately with photographic proof for an instant free replacement or refund.</p>
      <h3>3. Processing Timelines</h3>
      <p>Approved refunds are processed to your original payment medium (UPI or card) within 3-5 business days.</p>
    `;
  }
  
  content.innerHTML = `
    <h2 style="font-size: 28px; margin-bottom: 20px; color: var(--primary-green);">${title}</h2>
    <div style="font-size: 14px; line-height: 1.6; color: var(--text-dark);">
      ${body}
    </div>
    <div class="text-center" style="margin-top: 32px;">
      <button class="btn btn-primary" onclick="closeLegalModal()">Acknowledge & Close</button>
    </div>
  `;
  
  overlay.classList.add("active");
}

function closeLegalModal() {
  document.getElementById("legal-modal-overlay").classList.remove("active");
}

// Date helpers
function getTodayDateString() {
  const d = new Date();
  const yearStr = d.getFullYear();
  const monthStr = String(d.getMonth() + 1).padStart(2, '0');
  const dayStr = String(d.getDate()).padStart(2, '0');
  return `${yearStr}-${monthStr}-${dayStr}`;
}

function formatDateStringReadable(dateString) {
  const d = new Date(dateString);
  const options = { weekday: 'short', month: 'short', day: 'numeric' };
  return d.toLocaleDateString('en-US', options);
}

// ================= MERCHANT/ADMIN PORTAL HANDLERS =================

function triggerFileUpload() {
  document.getElementById("menu-upload-input").click();
}

function handleMenuFileUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  
  document.getElementById("upload-file-name").innerText = file.name;
  
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const data = JSON.parse(e.target.result);
      
      if (!data.daily || !Array.isArray(data.daily)) {
        showToast("Invalid file format. Must contain a 'daily' array of dishes.", true);
        return;
      }
      
      data.daily.forEach(dish => {
        if (!dish.id || !dish.id.startsWith("uploaded-")) {
          dish.id = "uploaded-" + Math.floor(1000 + Math.random() * 9000);
        }
        if (!dish.image) {
          dish.image = "images/hero_indian_feast.jpg";
        }
        
        // Save date mapping
        if (!foodDatabase.manualDates) {
          foodDatabase.manualDates = {};
        }
        if (!foodDatabase.manualDates[selectedDate]) {
          foodDatabase.manualDates[selectedDate] = [];
        }
        foodDatabase.manualDates[selectedDate].push(dish.id);
        
        // Merge/overwrite in database
        foodDatabase.daily = foodDatabase.daily.filter(d => d.id !== dish.id);
        foodDatabase.daily.push(dish);
      });
      
      // Update UI views
      renderDailyMenu();
      renderHomeSpecials();
      showToast(`Successfully uploaded & loaded ${data.daily.length} dishes for ${formatDateStringReadable(selectedDate)}!`);
      
    } catch(err) {
      showToast("Error reading file. Make sure it is valid JSON.", true);
      console.error(err);
    }
  };
  reader.readAsText(file);
}

function downloadMenuTemplate() {
  const template = {
    daily: [
      {
        id: "uploaded-" + Math.floor(1000 + Math.random() * 9000),
        name: "Special Butter Khichdi Thali",
        description: "Comforting spiced rice and yellow lentil thali with roasted papad, spicy pickle, and white butter.",
        price: 140,
        spice: 2,
        isVeg: true,
        allergens: ["Dairy"],
        category: "lunch",
        image: "images/hero_indian_feast.jpg"
      },
      {
        id: "uploaded-" + Math.floor(1000 + Math.random() * 9000),
        name: "Masala Dosa Plate",
        description: "Crispy fermented rice-lentil crepe rolled with spiced potato mash, served with fresh coconut chutney and hot sambar.",
        price: 100,
        spice: 1,
        isVeg: true,
        allergens: ["Dairy"],
        category: "breakfast",
        image: "images/snacks_samosa.jpg"
      }
    ]
  };
  
  const jsonStr = JSON.stringify(template, null, 2);
  const blob = new Blob([jsonStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement("a");
  a.href = url;
  a.download = "lunchbytes_menu_template.json";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  
  showToast("Sample menu template downloaded!");
}

function handleManualDishSubmit(event) {
  event.preventDefault();
  
  const name = document.getElementById("adm-name").value;
  const desc = document.getElementById("adm-desc").value;
  const price = parseInt(document.getElementById("adm-price").value);
  const category = document.getElementById("adm-category").value;
  const spice = parseInt(document.getElementById("adm-spice").value);
  const type = document.getElementById("adm-veg").value;
  const allergensInput = document.getElementById("adm-allergens").value;
  const targetDate = document.getElementById("adm-date").value;
  
  const allergensList = allergensInput 
    ? allergensInput.split(",").map(a => a.trim()).filter(a => a.length > 0) 
    : [];
    
  const newDish = {
    id: "manual-" + Math.floor(10000 + Math.random() * 90000),
    name: name,
    description: desc,
    price: price,
    spice: spice,
    isVeg: type === "veg",
    allergens: allergensList,
    category: category,
    image: category === "curries" ? "images/featured_curry.jpg" : "images/hero_indian_feast.jpg"
  };
  
  // Save to database
  foodDatabase.daily.push(newDish);
  
  if (!foodDatabase.manualDates) {
    foodDatabase.manualDates = {};
  }
  if (!foodDatabase.manualDates[targetDate]) {
    foodDatabase.manualDates[targetDate] = [];
  }
  foodDatabase.manualDates[targetDate].push(newDish.id);
  
  // Update view if active date matches targetDate
  if (selectedDate === targetDate) {
    renderDailyMenu();
  }
  
  showToast(`Successfully added "${name}" for date ${formatDateStringReadable(targetDate)}!`);
  document.getElementById("admin-manual-dish-form").reset();
}

