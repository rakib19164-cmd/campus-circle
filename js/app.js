/**
 * Campus Circle - Application Logic (JavaScript)
 * Handles Rendering, Filtering, Search, LocalStorage, Authentication, Donations, Landmarks Carousel, Modals & AI Chatbot
 */

document.addEventListener("DOMContentLoaded", () => {
  // Application State
  const state = {
    products: getStoredProducts(),
    requests: getStoredRequests(),
    donations: getStoredDonations(),
    activeCategory: "all",
    searchQuery: "",
    selectedCampus: "all",
    sortBy: "newest"
  };

  let pendingAction = null;
  let selectedIdCardPhoto = null;

  // DOM Elements Cache
  const productsGrid = document.getElementById("productsGrid");
  const requestsGrid = document.getElementById("requestsGrid");
  const donationsGrid = document.getElementById("donationsGrid");
  const productCountBadge = document.getElementById("productCountBadge");
  const categoryPillsContainer = document.getElementById("categoryPills");
  const searchInput = document.getElementById("searchInput");
  const heroSearchBtn = document.getElementById("heroSearchBtn");
  const heroCategorySelect = document.getElementById("heroCategorySelect");
  const campusFilterSelect = document.getElementById("campusFilterSelect");
  const mobileCampusSelect = document.getElementById("mobileCampusSelect");
  const sortSelect = document.getElementById("sortSelect");

  // Hero Landmark Slider DOM
  const heroSlides = document.querySelectorAll(".hero-slide");
  const heroLandmarkTag = document.getElementById("heroLandmarkTag");

  // Auth DOM
  const navAuthContainer = document.getElementById("navAuthContainer");
  const drawerAuthContainer = document.getElementById("drawerAuthContainer");
  const authModal = document.getElementById("authModal");
  const authAlertBox = document.getElementById("authAlertBox");
  const tabSignInBtn = document.getElementById("tabSignInBtn");
  const tabSignUpBtn = document.getElementById("tabSignUpBtn");
  const signInForm = document.getElementById("signInForm");
  const signUpForm = document.getElementById("signUpForm");
  const switchToSignUp = document.getElementById("switchToSignUp");
  const switchToSignIn = document.getElementById("switchToSignIn");
  const regCampus = document.getElementById("regCampus");

  // Student ID Upload Elements
  const idCardUploadArea = document.getElementById("idCardUploadArea");
  const regIdCardInput = document.getElementById("regIdCardInput");
  const idUploadPlaceholder = document.getElementById("idUploadPlaceholder");
  const idUploadPreviewWrap = document.getElementById("idUploadPreviewWrap");
  const idUploadPreview = document.getElementById("idUploadPreview");
  const removeIdPhotoBtn = document.getElementById("removeIdPhotoBtn");
  const useDemoIdBtn = document.getElementById("useDemoIdBtn");

  // Modals
  const sellModal = document.getElementById("sellModal");
  const requestModal = document.getElementById("requestModal");
  const detailModal = document.getElementById("detailModal");
  const donateRequestModal = document.getElementById("donateRequestModal");
  const adminModal = document.getElementById("adminModal");
  const userDashboardModal = document.getElementById("userDashboardModal");
  const openSellModalBtn = document.getElementById("openSellModalBtn");
  const openRequestModalBtn = document.getElementById("openRequestModalBtn");
  const openDonateModalBtn = document.getElementById("openDonateModalBtn");
  const openAdminBtn = document.getElementById("openAdminBtn");
  const drawerAdminBtn = document.getElementById("drawerAdminBtn");
  const adminPendingBadge = document.getElementById("adminPendingBadge");
  const drawerAdminPendingBadge = document.getElementById("drawerAdminPendingBadge");
  const adminStatsGrid = document.getElementById("adminStatsGrid");
  const adminDashboardList = document.getElementById("adminDashboardList");
  const userDashStatsGrid = document.getElementById("userDashStatsGrid");
  const userDashList = document.getElementById("userDashList");
  const userDashSubtitle = document.getElementById("userDashSubtitle");
  const detailModalBody = document.getElementById("detailModalBody");

  // Forms
  const sellForm = document.getElementById("sellForm");
  const requestForm = document.getElementById("requestForm");
  const donateRequestForm = document.getElementById("donateRequestForm");

  // Toast Container
  const toastContainer = document.getElementById("toastContainer");

  // Clone campus list to mobile and registration dropdowns
  if (campusFilterSelect) {
    if (mobileCampusSelect) {
      mobileCampusSelect.innerHTML = campusFilterSelect.innerHTML;
    }
    if (regCampus) {
      regCampus.innerHTML = `<option value="" disabled selected>Select Your University / Institute</option>` + campusFilterSelect.innerHTML;
    }
  }

  // ==========================================================================
  // Bangladesh Historical Landmarks Hero Carousel Auto-Scroll
  // ==========================================================================
  let currentSlideIndex = 0;
  if (heroSlides.length > 0) {
    setInterval(() => {
      heroSlides[currentSlideIndex].classList.remove("active");
      currentSlideIndex = (currentSlideIndex + 1) % heroSlides.length;
      heroSlides[currentSlideIndex].classList.add("active");

      const landmarkName = heroSlides[currentSlideIndex].getAttribute("data-landmark");
      if (heroLandmarkTag && landmarkName) {
        heroLandmarkTag.innerHTML = `<i class="fa-solid fa-landmark"></i> ${landmarkName}`;
      }
    }, 4500);
  }

  // ==========================================================================
  // Student ID Card Photo Upload Handlers
  // ==========================================================================
  if (idCardUploadArea && regIdCardInput) {
    idCardUploadArea.addEventListener("click", (e) => {
      if (e.target.id !== "removeIdPhotoBtn") {
        regIdCardInput.click();
      }
    });

    regIdCardInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          selectedIdCardPhoto = event.target.result;
          idUploadPreview.src = selectedIdCardPhoto;
          idUploadPlaceholder.style.display = "none";
          idUploadPreviewWrap.style.display = "block";
        };
        reader.readAsDataURL(file);
      }
    });
  }

  if (removeIdPhotoBtn) {
    removeIdPhotoBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      selectedIdCardPhoto = null;
      if (regIdCardInput) regIdCardInput.value = "";
      idUploadPreview.src = "";
      idUploadPreviewWrap.style.display = "none";
      idUploadPlaceholder.style.display = "block";
    });
  }

  if (useDemoIdBtn) {
    useDemoIdBtn.addEventListener("click", () => {
      selectedIdCardPhoto = "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80";
      idUploadPreview.src = selectedIdCardPhoto;
      idUploadPlaceholder.style.display = "none";
      idUploadPreviewWrap.style.display = "block";
      showToast("Demo Student ID photo attached for verification!", "success");
    });
  }

  // ==========================================================================
  // Toast Utilities
  // ==========================================================================

  function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    const icon = type === "success" ? "fa-circle-check" : "fa-circle-exclamation";
    toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(100%)";
      toast.style.transition = "all 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  // ==========================================================================
  // Authentication & User Profile Management
  // ==========================================================================

  function openAuthModal(mode = "signin", alertMsg = null) {
    if (authAlertBox) {
      if (alertMsg) {
        authAlertBox.textContent = alertMsg;
        authAlertBox.className = "auth-alert info";
        authAlertBox.style.display = "block";
      } else {
        authAlertBox.style.display = "none";
      }
    }

    if (mode === "signup") {
      tabSignUpBtn.classList.add("active");
      tabSignInBtn.classList.remove("active");
      signUpForm.style.display = "block";
      signInForm.style.display = "none";
    } else {
      tabSignInBtn.classList.add("active");
      tabSignUpBtn.classList.remove("active");
      signInForm.style.display = "block";
      signUpForm.style.display = "none";
    }

    authModal.classList.add("active");
  }

  function closeAuthModal() {
    authModal.classList.remove("active");
    if (authAlertBox) authAlertBox.style.display = "none";
  }

  function updateAuthUI() {
    const user = getCurrentUser();

    // Desktop Navbar Auth Container
    if (navAuthContainer) {
      if (user) {
        const isAdmin = user.role === "admin";
        navAuthContainer.innerHTML = `
          <div class="user-pill">
            <div class="user-avatar-sm">${user.name.charAt(0).toUpperCase()}</div>
            <span class="user-name-text" title="${user.name} (${user.campus})">${user.name.split(" ")[0]}</span>
            <button type="button" class="btn-user-dash" id="openUserDashBtn" title="${isAdmin ? 'Admin Dashboard' : 'My Student Dashboard'}">
              <i class="fa-solid ${isAdmin ? 'fa-user-shield' : 'fa-gauge-high'}"></i> ${isAdmin ? 'Panel' : 'Dashboard'}
            </button>
            <button class="btn-logout" id="logoutBtn" title="Log Out">
              <i class="fa-solid fa-arrow-right-from-bracket"></i>
            </button>
          </div>
        `;
        const openDashBtn = document.getElementById("openUserDashBtn");
        if (openDashBtn) {
          openDashBtn.addEventListener("click", () => {
            if (isAdmin) openAdminDashboard();
            else openUserDashboard();
          });
        }
        const logoutBtn = document.getElementById("logoutBtn");
        if (logoutBtn) {
          logoutBtn.addEventListener("click", handleLogout);
        }
      } else {
        navAuthContainer.innerHTML = `
          <button type="button" class="btn-auth-text" id="openSignInBtn">Sign In</button>
          <button type="button" class="btn-auth-pill" id="openSignUpBtn">Sign Up</button>
        `;
        document.getElementById("openSignInBtn").addEventListener("click", () => openAuthModal("signin"));
        document.getElementById("openSignUpBtn").addEventListener("click", () => openAuthModal("signup"));
      }
    }

    // Mobile Drawer Auth Container
    if (drawerAuthContainer) {
      if (user) {
        const isAdmin = user.role === "admin";
        drawerAuthContainer.innerHTML = `
          <div class="user-pill" style="width: 100%; justify-content: space-between; padding: 0.5rem 0.75rem;">
            <div style="display: flex; align-items: center; gap: 0.65rem;">
              <div class="user-avatar-sm">${user.name.charAt(0).toUpperCase()}</div>
              <div>
                <div style="font-size: 0.9rem; font-weight: 700; color: var(--secondary);">${user.name}</div>
                <div style="font-size: 0.75rem; color: var(--text-muted);">${user.campus}</div>
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 0.45rem;">
              <button type="button" class="btn-user-dash" id="drawerUserDashBtn">
                <i class="fa-solid ${isAdmin ? 'fa-user-shield' : 'fa-gauge-high'}"></i> ${isAdmin ? 'Admin' : 'Dashboard'}
              </button>
              <button class="btn-logout" id="drawerLogoutBtn" title="Log Out" style="color: var(--danger); font-size: 1rem;">
                <i class="fa-solid fa-arrow-right-from-bracket"></i>
              </button>
            </div>
          </div>
        `;
        const dDashBtn = document.getElementById("drawerUserDashBtn");
        if (dDashBtn) {
          dDashBtn.addEventListener("click", () => {
            closeDrawer();
            if (isAdmin) openAdminDashboard();
            else openUserDashboard();
          });
        }
        const drawerLogout = document.getElementById("drawerLogoutBtn");
        if (drawerLogout) {
          drawerLogout.addEventListener("click", handleLogout);
        }
      } else {
        drawerAuthContainer.innerHTML = `
          <div style="display: flex; gap: 0.5rem;">
            <button type="button" class="btn-auth-text" id="drawerSignInBtn" style="flex: 1; text-align: center; border: 1px solid var(--border-color);">Sign In</button>
            <button type="button" class="btn-auth-pill" id="drawerSignUpBtn" style="flex: 1; text-align: center;">Sign Up</button>
          </div>
        `;
        const dSignIn = document.getElementById("drawerSignInBtn");
        const dSignUp = document.getElementById("drawerSignUpBtn");
        if (dSignIn) dSignIn.addEventListener("click", () => { closeDrawer(); openAuthModal("signin"); });
        if (dSignUp) dSignUp.addEventListener("click", () => { closeDrawer(); openAuthModal("signup"); });
      }
    }
  }

  function handleLogout() {
    logoutCurrentUser();
    updateAuthUI();
    showToast("You have been signed out.", "success");
  }

  function handlePendingAction() {
    const user = getCurrentUser();
    if (!pendingAction || !user) return;

    const action = pendingAction;
    pendingAction = null;

    if (action === "sell") {
      document.getElementById("sellerName").value = user.name || "";
      document.getElementById("sellerPhone").value = user.phone || "";
      document.getElementById("sellCampus").value = user.campus || "";
      document.getElementById("sellDepartment").value = user.department || "";
      sellModal.classList.add("active");
    } else if (action === "request") {
      document.getElementById("reqStudentName").value = user.name + (user.department ? ` (${user.department})` : "");
      document.getElementById("reqCampus").value = user.campus || "";
      requestModal.classList.add("active");
    } else if (action.type === "offer") {
      document.getElementById("sellerName").value = user.name || "";
      document.getElementById("sellerPhone").value = user.phone || "";
      document.getElementById("sellCampus").value = user.campus || "";
      document.getElementById("sellDepartment").value = user.department || "";
      const titleInput = document.getElementById("sellTitle");
      if (titleInput) {
        titleInput.value = action.title.replace("Looking for ", "").replace("Need ", "");
      }
      sellModal.classList.add("active");
    } else if (action.type === "donate_request") {
      document.getElementById("donateReqItemId").value = action.donId;
      document.getElementById("donateModalItemTitle").textContent = action.donTitle;
      document.getElementById("donateModalDonorName").textContent = action.donDonor;
      document.getElementById("donateReqName").value = user.name + (user.studentId ? ` (${user.studentId})` : "");
      document.getElementById("donateReqCampus").value = user.campus || "";
      document.getElementById("donateReqPhone").value = user.phone || "";
      donateRequestModal.classList.add("active");
    } else if (action === "donate") {
      document.getElementById("sellerName").value = user.name || "";
      document.getElementById("sellerPhone").value = user.phone || "";
      document.getElementById("sellCampus").value = user.campus || "";
      document.getElementById("sellDepartment").value = user.department || "";
      document.getElementById("sellPrice").value = "0";
      document.getElementById("sellTitle").value = "Free Donation: ";
      sellModal.classList.add("active");
    } else if (action === "admin") {
      if (user.role === "admin") {
        openAdminDashboard();
      } else {
        showToast("Admin privileges required. Use Demo Admin or admin@campuscircle.edu.", "error");
      }
    }
  }

  // Auth Tab Listeners
  if (tabSignInBtn) {
    tabSignInBtn.addEventListener("click", () => {
      tabSignInBtn.classList.add("active");
      tabSignUpBtn.classList.remove("active");
      signInForm.style.display = "block";
      signUpForm.style.display = "none";
    });
  }

  if (tabSignUpBtn) {
    tabSignUpBtn.addEventListener("click", () => {
      tabSignUpBtn.classList.add("active");
      tabSignInBtn.classList.remove("active");
      signUpForm.style.display = "block";
      signInForm.style.display = "none";
    });
  }

  if (switchToSignUp) {
    switchToSignUp.addEventListener("click", (e) => {
      e.preventDefault();
      tabSignUpBtn.click();
    });
  }

  if (switchToSignIn) {
    switchToSignIn.addEventListener("click", (e) => {
      e.preventDefault();
      tabSignInBtn.click();
    });
  }

  // Sign In Form Submission
  if (signInForm) {
    signInForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const loginIdentifier = document.getElementById("loginEmail").value.trim().toLowerCase();
      const password = document.getElementById("loginPassword").value;

      const registeredUsers = getRegisteredUsers();
      const matched = registeredUsers.find(u => 
        (u.email.toLowerCase() === loginIdentifier || u.phone === loginIdentifier || (u.studentId && u.studentId.toLowerCase() === loginIdentifier)) &&
        u.password === password
      );

      if (matched) {
        setCurrentUser(matched);
        updateAuthUI();
        closeAuthModal();
        signInForm.reset();
        showToast(`Welcome back, ${matched.name}!`, "success");
        handlePendingAction();
      } else {
        authAlertBox.textContent = "Invalid student credentials or password. Please try again or create an account.";
        authAlertBox.className = "auth-alert error";
        authAlertBox.style.display = "block";
      }
    });
  }

  // Quick Demo Login Buttons (Student & Admin)
  const demoStudentBtn = document.getElementById("demoStudentBtn");
  const demoAdminBtn = document.getElementById("demoAdminBtn");

  if (demoStudentBtn) {
    demoStudentBtn.addEventListener("click", () => {
      const users = getRegisteredUsers();
      const student = users.find(u => u.role !== "admin") || users[0];
      if (student) {
        setCurrentUser(student);
        updateAuthUI();
        closeAuthModal();
        showToast(`Signed in as Demo Student (${student.name})`, "success");
        handlePendingAction();
      }
    });
  }

  if (demoAdminBtn) {
    demoAdminBtn.addEventListener("click", () => {
      const users = getRegisteredUsers();
      const admin = users.find(u => u.role === "admin");
      if (admin) {
        setCurrentUser(admin);
        updateAuthUI();
        closeAuthModal();
        showToast("Signed in as CampusCircle Admin!", "success");
        if (pendingAction) {
          handlePendingAction();
        } else {
          openAdminDashboard();
        }
      }
    });
  }

  // Sign Up Form Submission (with ID Card validation)
  if (signUpForm) {
    signUpForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fullName = document.getElementById("regFullName").value.trim();
      const campus = document.getElementById("regCampus").value;
      const dept = document.getElementById("regDept").value.trim();
      const phone = document.getElementById("regPhone").value.trim();
      const studentId = document.getElementById("regStudentId").value.trim();
      const email = document.getElementById("regEmail").value.trim().toLowerCase();
      const password = document.getElementById("regPassword").value;

      if (!campus || campus === "all") {
        authAlertBox.textContent = "Please select your university or institute.";
        authAlertBox.className = "auth-alert error";
        authAlertBox.style.display = "block";
        return;
      }

      if (!selectedIdCardPhoto) {
        authAlertBox.textContent = "Please attach a photo of your Student ID or Registration Card for verification.";
        authAlertBox.className = "auth-alert error";
        authAlertBox.style.display = "block";
        return;
      }

      const users = getRegisteredUsers();
      const exists = users.find(u => u.email.toLowerCase() === email || u.phone === phone);
      if (exists) {
        authAlertBox.textContent = "An account with this email or mobile already exists. Please sign in.";
        authAlertBox.className = "auth-alert error";
        authAlertBox.style.display = "block";
        return;
      }

      const newUser = {
        id: "usr-" + Date.now(),
        name: fullName,
        campus,
        department: dept,
        phone,
        studentId,
        email,
        idCardPhoto: selectedIdCardPhoto,
        password
      };

      registerNewUser(newUser);
      setCurrentUser(newUser);
      updateAuthUI();
      closeAuthModal();
      signUpForm.reset();
      selectedIdCardPhoto = null;
      if (idUploadPreviewWrap) idUploadPreviewWrap.style.display = "none";
      if (idUploadPlaceholder) idUploadPlaceholder.style.display = "block";

      showToast(`Account verified & created! Welcome, ${fullName.split(" ")[0]}!`, "success");
      handlePendingAction();
    });
  }

  // ==========================================================================
  // Product Rendering
  // ==========================================================================

  function filterAndSortProducts() {
    const favs = getFavorites();
    // Only show approved listings on the public marketplace
    let filtered = state.products.filter(p => !p.status || p.status === "approved");

    // Filter by category or saved
    if (state.activeCategory === "saved") {
      filtered = filtered.filter(p => favs.includes(p.id));
    } else if (state.activeCategory !== "all") {
      filtered = filtered.filter(p => p.category.toLowerCase() === state.activeCategory.toLowerCase());
    }

    // Filter by campus
    if (state.selectedCampus !== "all") {
      filtered = filtered.filter(p => 
        p.campus.toLowerCase().includes(state.selectedCampus.toLowerCase())
      );
    }

    // Filter by search query
    if (state.searchQuery.trim() !== "") {
      const q = state.searchQuery.toLowerCase().trim();
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.department.toLowerCase().includes(q) ||
        p.campus.toLowerCase().includes(q)
      );
    }

    // Sort products
    if (state.sortBy === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (state.sortBy === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
  }

  function renderProducts() {
    const productsToRender = filterAndSortProducts();
    const favs = getFavorites();

    productCountBadge.textContent = `${productsToRender.length} Item${productsToRender.length === 1 ? '' : 's'}`;

    if (productsToRender.length === 0) {
      productsGrid.innerHTML = `
        <div class="empty-state">
          <i class="fa-solid fa-box-open"></i>
          <h3>No Campus Listings Found</h3>
          <p>We couldn't find items matching your current filters or search terms.</p>
          <button class="btn-sell" id="resetFiltersBtn">Reset Filters</button>
        </div>
      `;

      const resetBtn = document.getElementById("resetFiltersBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state.activeCategory = "all";
          state.searchQuery = "";
          state.selectedCampus = "all";
          searchInput.value = "";
          campusFilterSelect.value = "all";
          if (mobileCampusSelect) mobileCampusSelect.value = "all";
          heroCategorySelect.value = "all";
          updatePillStyles();
          renderProducts();
        });
      }
      return;
    }

    productsGrid.innerHTML = productsToRender.map(product => {
      const isFav = favs.includes(product.id);
      const discountPercentage = product.originalPrice && product.originalPrice > product.price
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : null;

      const firstLetter = product.sellerName ? product.sellerName.charAt(0) : "S";

      return `
        <article class="product-card" data-id="${product.id}">
          <div class="card-image-wrap">
            <img src="${product.image}" alt="${product.title}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80'">
            <span class="card-condition-pill">${product.condition}</span>
            <button class="card-fav-btn ${isFav ? 'favorited' : ''}" data-fav-id="${product.id}" title="${isFav ? 'Remove from saved' : 'Save for later'}" aria-label="Save for later">
              <i class="${isFav ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}"></i>
            </button>
            ${product.badge ? `<span class="card-badge-highlight">${product.badge}</span>` : ''}
          </div>

          <div class="card-body">
            <div class="card-price-row">
              <span class="card-price">৳${product.price}</span>
              ${product.originalPrice ? `<span class="card-orig-price">৳${product.originalPrice}</span>` : ''}
              ${discountPercentage ? `<span class="card-discount">${discountPercentage}% OFF</span>` : ''}
            </div>

            <h3 class="card-title" title="${product.title}">${product.title}</h3>

            <div class="card-location">
              <i class="fa-solid fa-location-dot"></i>
              <span>${product.campus}</span>
            </div>

            <div class="card-footer">
              <div class="card-seller" title="${product.department || 'Student'}">
                <div class="seller-avatar">${firstLetter}</div>
                <span>${product.sellerName.split(" ")[0]}</span>
              </div>
              <button class="btn-card-action view-detail-btn" data-detail-id="${product.id}">
                View Details
              </button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    // Attach click handlers to favorite buttons
    document.querySelectorAll(".card-fav-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.getAttribute("data-fav-id");
        const updatedFavs = toggleFavoriteStorage(id);
        const isNowFav = updatedFavs.includes(id);

        btn.classList.toggle("favorited", isNowFav);
        const icon = btn.querySelector("i");
        if (icon) {
          icon.className = isNowFav ? "fa-solid fa-heart" : "fa-regular fa-heart";
        }

        showToast(isNowFav ? "Saved to your favorites!" : "Removed from favorites", isNowFav ? "success" : "error");

        if (state.activeCategory === "saved") {
          renderProducts();
        }
      });
    });

    // Attach click handlers to view detail buttons
    document.querySelectorAll(".view-detail-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.getAttribute("data-detail-id");
        openProductDetailModal(id);
      });
    });

    // Make entire card clickable for detail view
    document.querySelectorAll(".product-card").forEach(card => {
      card.addEventListener("click", (e) => {
        if (!e.target.closest(".card-fav-btn") && !e.target.closest(".view-detail-btn")) {
          const id = card.getAttribute("data-id");
          openProductDetailModal(id);
        }
      });
    });
  }

  // ==========================================================================
  // Campus Donation Corner Rendering (100% Free Items)
  // ==========================================================================

  function renderDonations() {
    if (!donationsGrid) return;
    const donations = state.donations.filter(d => !d.status || d.status === "approved");

    if (donations.length === 0) {
      donationsGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <i class="fa-solid fa-hand-holding-heart"></i>
          <h3>No Free Donated Items Available Right Now</h3>
          <p>Be the first senior student or alumni to donate an item to juniors!</p>
        </div>
      `;
      return;
    }

    donationsGrid.innerHTML = donations.map(item => `
      <article class="donation-card" data-id="${item.id}">
        <div class="donation-img-wrap">
          <img src="${item.image}" alt="${item.title}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80'">
        </div>
        <div class="donation-body">
          <h3 class="donation-title" title="${item.title}">${item.title}</h3>
          <p class="donation-note">"${item.note}"</p>

          <div style="font-size: 0.775rem; color: var(--text-muted); margin-bottom: 0.85rem; line-height: 1.4;">
            <div><i class="fa-solid fa-user-graduate" style="color: #ec4899;"></i> Donor: <strong>${item.donorName}</strong> (${item.donorYear || 'Senior'})</div>
            <div><i class="fa-solid fa-location-dot" style="color: var(--primary);"></i> ${item.campus}</div>
          </div>

          <button class="btn-req-free" data-don-id="${item.id}" data-don-title="${item.title}" data-don-donor="${item.donorName}">
            <i class="fa-solid fa-hand-holding-heart"></i> Request Free Item
          </button>
        </div>
      </article>
    `).join("");

    // Attach click listeners to Request Free Item buttons (Auth Protected)
    document.querySelectorAll(".btn-req-free").forEach(btn => {
      btn.addEventListener("click", () => {
        const user = getCurrentUser();
        const donId = btn.getAttribute("data-don-id");
        const donTitle = btn.getAttribute("data-don-title");
        const donDonor = btn.getAttribute("data-don-donor");

        if (!user) {
          pendingAction = { type: "donate_request", donId, donTitle, donDonor };
          openAuthModal("signin", "🔒 Please sign in with your student account to request this free donated item.");
          return;
        }

        document.getElementById("donateReqItemId").value = donId;
        document.getElementById("donateModalItemTitle").textContent = donTitle;
        document.getElementById("donateModalDonorName").textContent = donDonor;
        document.getElementById("donateReqName").value = user.name + (user.studentId ? ` (${user.studentId})` : "");
        document.getElementById("donateReqCampus").value = user.campus || "";
        document.getElementById("donateReqPhone").value = user.phone || "";

        donateRequestModal.classList.add("active");
      });
    });
  }

  // Donation Request Form Submit
  if (donateRequestForm) {
    donateRequestForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const itemId = document.getElementById("donateReqItemId").value;
      const studentName = document.getElementById("donateReqName").value.trim();
      const campus = document.getElementById("donateReqCampus").value.trim();
      const phone = document.getElementById("donateReqPhone").value.trim();
      const reason = document.getElementById("donateReqReason").value.trim();

      const newReq = {
        id: "donreq-" + Date.now(),
        itemId,
        itemTitle: document.getElementById("donateModalItemTitle").textContent || "Free Item",
        studentName,
        campus,
        phone,
        reason,
        status: "pending",
        date: "Pending Review"
      };

      saveDonationRequestToStorage(newReq);
      updateAdminBadges();
      donateRequestModal.classList.remove("active");
      donateRequestForm.reset();
      showToast("⏳ Donation request submitted! Waiting for Admin Approval.", "success");
    });
  }

  // Open Donate Item Form Trigger
  if (openDonateModalBtn) {
    openDonateModalBtn.addEventListener("click", () => {
      const user = getCurrentUser();
      if (!user) {
        pendingAction = "donate";
        openAuthModal("signin", "🔒 Please sign in to donate an item to fellow university students.");
        return;
      }

      document.getElementById("sellerName").value = user.name || "";
      document.getElementById("sellerPhone").value = user.phone || "";
      document.getElementById("sellCampus").value = user.campus || "";
      document.getElementById("sellDepartment").value = user.department || "";
      document.getElementById("sellPrice").value = "0";
      document.getElementById("sellTitle").value = "Free Donation: ";
      sellModal.classList.add("active");
    });
  }

  // ==========================================================================
  // Student Requests / Wanted Board Rendering
  // ==========================================================================

  function renderRequests() {
    if (!requestsGrid) return;
    const approvedRequests = state.requests.filter(r => !r.status || r.status === "approved");

    if (approvedRequests.length === 0) {
      requestsGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <i class="fa-solid fa-clipboard-question"></i>
          <h3>No Requests Yet</h3>
          <p>Be the first to post what you are looking for!</p>
        </div>
      `;
      return;
    }

    requestsGrid.innerHTML = approvedRequests.map(req => {
      return `
        <article class="request-card">
          <div class="req-header">
            <span class="urgency-badge urgency-${req.urgency}">${req.urgency} Priority</span>
            <span style="font-size: 0.775rem; color: var(--text-light);"><i class="fa-regular fa-clock"></i> ${req.date}</span>
          </div>

          <h3 class="req-title">${req.title}</h3>
          <p class="req-note">${req.note || "Looking for reasonable offers from campus students."}</p>

          <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 0.65rem;">
            <span><i class="fa-solid fa-user-graduate" style="color: var(--primary);"></i> ${req.studentName}</span>
            <span style="margin: 0 0.35rem;">•</span>
            <span><i class="fa-solid fa-location-dot"></i> ${req.campus || 'Main Campus'}</span>
          </div>

          <div class="req-footer">
            <span class="req-budget">Budget: ${req.budget || 'Negotiable'}</span>
            <button class="btn-offer" data-req-title="${req.title}">
              <i class="fa-solid fa-handshake"></i> I Have This
            </button>
          </div>
        </article>
      `;
    }).join("");

    // Attach click handler to "I Have This" buttons (Auth protected)
    document.querySelectorAll(".btn-offer").forEach(btn => {
      btn.addEventListener("click", () => {
        const title = btn.getAttribute("data-req-title");
        const user = getCurrentUser();

        if (!user) {
          pendingAction = { type: "offer", title };
          openAuthModal("signin", "🔒 Please sign in to connect with this student and offer your item.");
          return;
        }

        document.getElementById("sellerName").value = user.name || "";
        document.getElementById("sellerPhone").value = user.phone || "";
        document.getElementById("sellCampus").value = user.campus || "";
        document.getElementById("sellDepartment").value = user.department || "";

        const titleInput = document.getElementById("sellTitle");
        if (titleInput) {
          titleInput.value = title.replace("Looking for ", "").replace("Need ", "");
          titleInput.focus();
        }

        sellModal.classList.add("active");
        showToast("Pre-filled listing form with the requested item!", "success");
      });
    });
  }

  // ==========================================================================
  // Category Pill Handling
  // ==========================================================================

  function updatePillStyles() {
    document.querySelectorAll(".cat-pill").forEach(pill => {
      if (pill.getAttribute("data-category") === state.activeCategory) {
        pill.classList.add("active");
      } else {
        pill.classList.remove("active");
      }
    });
  }

  if (categoryPillsContainer) {
    categoryPillsContainer.addEventListener("click", (e) => {
      const pill = e.target.closest(".cat-pill");
      if (!pill) return;

      const cat = pill.getAttribute("data-category");
      state.activeCategory = cat;
      updatePillStyles();
      renderProducts();
    });
  }

  // Quick category links in footer
  document.querySelectorAll(".cat-quick-link").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const cat = link.getAttribute("data-cat");
      state.activeCategory = cat;
      updatePillStyles();
      renderProducts();
      document.getElementById("marketplace").scrollIntoView({ behavior: "smooth" });
    });
  });

  // ==========================================================================
  // Search & Campus Filters
  // ==========================================================================

  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderProducts();
  });

  heroSearchBtn.addEventListener("click", () => {
    state.searchQuery = searchInput.value;
    if (heroCategorySelect.value !== "all") {
      state.activeCategory = heroCategorySelect.value;
      updatePillStyles();
    }
    renderProducts();
    document.getElementById("marketplace").scrollIntoView({ behavior: "smooth" });
  });

  heroCategorySelect.addEventListener("change", (e) => {
    state.activeCategory = e.target.value;
    updatePillStyles();
    renderProducts();
  });

  campusFilterSelect.addEventListener("change", (e) => {
    state.selectedCampus = e.target.value;
    if (mobileCampusSelect) mobileCampusSelect.value = e.target.value;
    renderProducts();
    const selectedText = campusFilterSelect.options[campusFilterSelect.selectedIndex].text;
    showToast(`Showing items for: ${selectedText}`, "success");
  });

  if (mobileCampusSelect) {
    mobileCampusSelect.addEventListener("change", (e) => {
      state.selectedCampus = e.target.value;
      campusFilterSelect.value = e.target.value;
      renderProducts();
      closeDrawer();
      const selectedText = mobileCampusSelect.options[mobileCampusSelect.selectedIndex].text;
      showToast(`Showing items for: ${selectedText}`, "success");
    });
  }

  sortSelect.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderProducts();
  });

  // ==========================================================================
  // Product Detail Modal View (Realistic Campus Item Details)
  // ==========================================================================

  function openProductDetailModal(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;

    const discountPercentage = product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

    const cleanPhone = product.sellerPhone.replace(/[^0-9]/g, "");
    const waMessage = encodeURIComponent(`Hi ${product.sellerName}, I found your listing for "${product.title}" on Campus Circle. Is it available for campus handover?`);
    const waUrl = `https://wa.me/${cleanPhone}?text=${waMessage}`;

    const checklistHtml = product.checklist && product.checklist.length > 0 ? `
      <div class="checklist-box">
        <div class="checklist-title">
          <i class="fa-solid fa-circle-check" style="color: var(--accent);"></i> Verified Item Inspection Highlights
        </div>
        <ul class="checklist-list">
          ${product.checklist.map(item => `
            <li class="checklist-item"><i class="fa-solid fa-check"></i> <span>${item}</span></li>
          `).join("")}
        </ul>
      </div>
    ` : "";

    detailModalBody.innerHTML = `
      <div class="detail-modal-grid">
        <div>
          <div class="detail-img-box">
            <img src="${product.image}" alt="${product.title}">
          </div>
          <div style="margin-top: 1rem; background: #f8fafc; border: 1px solid var(--border-color); padding: 0.9rem; border-radius: var(--radius-sm); font-size: 0.825rem; color: var(--text-muted); line-height: 1.45;">
            <div style="font-weight: 700; color: var(--secondary); margin-bottom: 0.3rem;">
              <i class="fa-solid fa-handshake" style="color: var(--primary);"></i> Recommended Campus Handover Spot:
            </div>
            <div>${product.handoverSpot || product.campus}</div>
            <div style="margin-top: 0.4rem; font-size: 0.775rem; color: #16a34a; font-weight: 600;">
              <i class="fa-solid fa-shield-halved"></i> Inspect item physically before paying cash/bKash.
            </div>
          </div>
        </div>

        <div class="detail-info">
          <div class="detail-meta-pill">
            <i class="fa-solid fa-graduation-cap"></i> ${product.category.toUpperCase()} • ${product.condition}
          </div>

          <h2 class="detail-title">${product.title}</h2>

          <div class="detail-price-box">
            <span class="detail-price">৳${product.price}</span>
            ${product.originalPrice ? `<span class="detail-orig-price">৳${product.originalPrice}</span>` : ''}
            ${discountPercentage ? `<span class="card-discount">${discountPercentage}% SAVINGS</span>` : ''}
          </div>

          <!-- Realistic Specs Grid -->
          <div class="detail-specs-grid">
            <div class="detail-spec-card">
              <span class="spec-label">Condition</span>
              <span class="spec-val">${product.condition}</span>
            </div>
            <div class="detail-spec-card">
              <span class="spec-label">Usage Duration</span>
              <span class="spec-val">${product.semesterUsed || '1 Semester'}</span>
            </div>
            <div class="detail-spec-card">
              <span class="spec-label">Reason for Sale</span>
              <span class="spec-val">${product.reasonForSale || 'Course completed'}</span>
            </div>
            <div class="detail-spec-card">
              <span class="spec-label">Campus Area</span>
              <span class="spec-val" style="font-size: 0.8rem;">${product.campus.split('/')[0]}</span>
            </div>
          </div>

          ${checklistHtml}

          <div style="margin-bottom: 1.15rem;">
            <div style="font-size: 0.825rem; font-weight: 700; color: var(--secondary); margin-bottom: 0.35rem;">
              Description & Notes:
            </div>
            <p class="detail-desc" style="margin-bottom: 0;">${product.description || 'No additional description provided.'}</p>
          </div>

          <div class="detail-seller-box">
            <div class="seller-header">
              <div class="seller-avatar-large">${product.sellerName.charAt(0)}</div>
              <div class="seller-details">
                <h5>${product.sellerName} <i class="fa-solid fa-circle-check" style="color: var(--accent); font-size: 0.85rem;" title="Verified Student"></i></h5>
                <p>${product.department || 'Student'} • ${product.campus}</p>
              </div>
            </div>

            <div class="seller-contact-actions">
              <a href="${waUrl}" target="_blank" rel="noopener" class="btn-contact-action btn-whatsapp">
                <i class="fa-brands fa-whatsapp"></i> Chat on WhatsApp
              </a>
              <a href="tel:${cleanPhone}" class="btn-contact-action btn-call">
                <i class="fa-solid fa-phone"></i> Call Seller
              </a>
            </div>
          </div>

          <div style="font-size: 0.775rem; color: var(--text-light); display: flex; justify-content: space-between;">
            <span><i class="fa-regular fa-clock"></i> Listed: ${product.date}</span>
            <span>Listing ID: ${product.id}</span>
          </div>
        </div>
      </div>
    `;

    document.getElementById("detailHeaderTitle").textContent = product.title;
    detailModal.classList.add("active");
  }

  // ==========================================================================
  // Auth-Gated Button Triggers
  // ==========================================================================

  // Post Listing Gate
  openSellModalBtn.addEventListener("click", () => {
    const user = getCurrentUser();
    if (!user) {
      pendingAction = "sell";
      openAuthModal("signin", "🔒 Please sign in with your student account to post an item for sale.");
      return;
    }

    document.getElementById("sellerName").value = user.name || "";
    document.getElementById("sellerPhone").value = user.phone || "";
    document.getElementById("sellCampus").value = user.campus || "";
    document.getElementById("sellDepartment").value = user.department || "";
    sellModal.classList.add("active");
  });

  // Post Request Gate
  openRequestModalBtn.addEventListener("click", () => {
    const user = getCurrentUser();
    if (!user) {
      pendingAction = "request";
      openAuthModal("signin", "🔒 Please sign in with your student account to post on the Wanted Board.");
      return;
    }

    document.getElementById("reqStudentName").value = user.name + (user.department ? ` (${user.department})` : "");
    document.getElementById("reqCampus").value = user.campus || "";
    requestModal.classList.add("active");
  });

  // Close modals
  document.querySelectorAll(".modal-close-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const modalId = btn.getAttribute("data-close");
      const targetModal = document.getElementById(modalId);
      if (targetModal) targetModal.classList.remove("active");
    });
  });

  // Close modals on clicking overlay backdrop
  [sellModal, requestModal, detailModal, authModal, donateRequestModal, adminModal, userDashboardModal].forEach(modal => {
    if (!modal) return;
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.remove("active");
      }
    });
  });

  // Sample image buttons in Sell form
  document.querySelectorAll(".sample-img-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const imgUrl = btn.getAttribute("data-img");
      const input = document.getElementById("sellImage");
      if (input) input.value = imgUrl;
      showToast("Sample photo selected!", "success");
    });
  });

  // ==========================================================================
  // Form Submissions
  // ==========================================================================

  // Post Listing Form Submit
  sellForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("sellTitle").value.trim();
    const category = document.getElementById("sellCategory").value;
    const condition = document.getElementById("sellCondition").value;
    const price = Number(document.getElementById("sellPrice").value);
    const originalPrice = Number(document.getElementById("sellOriginalPrice").value) || null;
    const campus = document.getElementById("sellCampus").value.trim();
    const department = document.getElementById("sellDepartment").value.trim() || "Student";
    const image = document.getElementById("sellImage").value.trim() || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80";
    const description = document.getElementById("sellDescription").value.trim();
    const sellerName = document.getElementById("sellerName").value.trim();
    const sellerPhone = document.getElementById("sellerPhone").value.trim();

    const currentUser = getCurrentUser();
    const newProduct = {
      id: "prod-" + Date.now(),
      title,
      category,
      price,
      originalPrice,
      condition,
      campus,
      department,
      sellerName,
      sellerPhone,
      sellerEmail: currentUser ? currentUser.email : "",
      sellerYear: "Student",
      date: "Pending Review",
      description,
      image,
      badge: price === 0 ? "100% Free" : "Newly Listed",
      status: "pending"
    };

    saveProductToStorage(newProduct);
    state.products = getStoredProducts();
    updateAdminBadges();

    sellForm.reset();
    sellModal.classList.remove("active");

    showToast("⏳ Listing submitted! Waiting for Admin Approval in the Dashboard.", "success");
  });

  // Request Form Submit (Wanted Board / Wishlist)
  requestForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("reqTitle").value.trim();
    const category = document.getElementById("reqCategory").value;
    const urgency = document.getElementById("reqUrgency").value;
    const budget = document.getElementById("reqBudget").value.trim() || "Negotiable";
    const campus = document.getElementById("reqCampus").value.trim() || "Main Campus";
    const studentName = document.getElementById("reqStudentName").value.trim();
    const note = document.getElementById("reqNote").value.trim();
    const currentUser = getCurrentUser();

    const newRequest = {
      id: "req-" + Date.now(),
      title,
      category,
      budget,
      studentName,
      department: "Student",
      campus,
      submittedBy: currentUser ? currentUser.email : "",
      date: "Pending Review",
      urgency,
      note,
      status: "pending"
    };

    saveRequestToStorage(newRequest);
    state.requests = getStoredRequests();
    updateAdminBadges();

    requestForm.reset();
    requestModal.classList.remove("active");

    showToast("⏳ Wanted / Wishlist post submitted! Waiting for Admin Approval.", "success");
  });

  // ==========================================================================
  // Mobile Drawer Navigation Logic
  // ==========================================================================
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const closeDrawerBtn = document.getElementById("closeDrawerBtn");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const drawerSellBtn = document.getElementById("drawerSellBtn");

  function openDrawer() {
    if (mobileDrawer) mobileDrawer.classList.add("active");
    if (drawerBackdrop) drawerBackdrop.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    if (mobileDrawer) mobileDrawer.classList.remove("active");
    if (drawerBackdrop) drawerBackdrop.classList.remove("active");
    document.body.style.overflow = "";
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener("click", openDrawer);
  if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeDrawer);

  if (drawerSellBtn) {
    drawerSellBtn.addEventListener("click", () => {
      closeDrawer();
      openSellModalBtn.click();
    });
  }

  document.querySelectorAll(".drawer-link").forEach(link => {
    link.addEventListener("click", () => {
      closeDrawer();
      document.querySelectorAll(".drawer-link").forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });

  // ==========================================================================
  // Admin Approval Dashboard Controller
  // ==========================================================================
  let currentAdminTab = "pending";

  function updateAdminBadges() {
    const count = getPendingCount();
    [adminPendingBadge, drawerAdminPendingBadge].forEach(badge => {
      if (!badge) return;
      if (count > 0) {
        badge.textContent = count;
        badge.style.display = "inline-flex";
      } else {
        badge.style.display = "none";
      }
    });
  }

  function handleAdminAccess(e) {
    if (e) e.preventDefault();
    const user = getCurrentUser();
    if (!user || user.role !== "admin") {
      pendingAction = "admin";
      openAuthModal(
        "signin",
        "🛡️ Admin access required. Sign in as Admin or click 'Demo Admin' below to open the Approval Dashboard."
      );
      return;
    }
    openAdminDashboard();
  }

  if (openAdminBtn) openAdminBtn.addEventListener("click", handleAdminAccess);
  if (drawerAdminBtn) {
    drawerAdminBtn.addEventListener("click", (e) => {
      closeDrawer();
      handleAdminAccess(e);
    });
  }

  function openAdminDashboard() {
    if (!adminModal) return;
    renderAdminDashboard();
    adminModal.classList.add("active");
  }

  // Admin Dashboard Tab Switching
  document.querySelectorAll(".admin-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".admin-tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentAdminTab = btn.getAttribute("data-admin-tab");
      renderAdminDashboard();
    });
  });

  function getUnifiedModerationItems() {
    const products = getStoredProducts().map(p => ({
      itemType: "listing",
      typeLabel: "Marketplace Listing",
      id: p.id,
      title: p.title,
      subtitle: `${p.price === 0 ? "Free (৳0)" : "৳" + p.price} • ${p.condition} • ${p.campus}`,
      author: `${p.sellerName} (${p.sellerPhone || p.sellerEmail || "Student"})`,
      note: p.description,
      image: p.image,
      date: p.date,
      status: p.status || "approved"
    }));

    const requests = getStoredRequests().map(r => ({
      itemType: "wanted",
      typeLabel: "Wanted / Wishlist",
      id: r.id,
      title: r.title,
      subtitle: `Budget: ${r.budget || "Negotiable"} • ${r.urgency} Priority • ${r.campus}`,
      author: r.studentName,
      note: r.note || "No extra notes.",
      image: null,
      date: r.date,
      status: r.status || "approved"
    }));

    const donReqs = getStoredDonationRequests().map(d => ({
      itemType: "donation",
      typeLabel: "Free Item Request",
      id: d.id,
      title: `Request for: ${d.itemTitle || d.itemId}`,
      subtitle: `${d.campus} • Phone: ${d.phone}`,
      author: d.studentName,
      note: d.reason || "Student requested this donated item.",
      image: null,
      date: d.date || "Just now",
      status: d.status || "pending"
    }));

    return [...products, ...requests, ...donReqs];
  }

  function renderAdminDashboard() {
    if (!adminDashboardList || !adminStatsGrid) return;

    const allItems = getUnifiedModerationItems();
    const pendingItems = allItems.filter(i => i.status === "pending");
    const approvedItems = allItems.filter(i => i.status === "approved");
    const rejectedItems = allItems.filter(i => i.status === "rejected");
    const users = getRegisteredUsers().filter(u => u.role !== "admin");

    const liveListingsCount = getStoredProducts().filter(p => !p.status || p.status === "approved").length;
    const liveWantedCount = getStoredRequests().filter(r => !r.status || r.status === "approved").length;

    adminStatsGrid.innerHTML = `
      <div class="admin-stat-card ${pendingItems.length > 0 ? "highlight" : ""}">
        <span class="admin-stat-label"><i class="fa-solid fa-hourglass-half" style="color: #d97706;"></i> Pending Queue</span>
        <span class="admin-stat-value">${pendingItems.length}</span>
      </div>
      <div class="admin-stat-card">
        <span class="admin-stat-label"><i class="fa-solid fa-store" style="color: var(--primary);"></i> Live Listings</span>
        <span class="admin-stat-value">${liveListingsCount}</span>
      </div>
      <div class="admin-stat-card">
        <span class="admin-stat-label"><i class="fa-solid fa-clipboard-question" style="color: #0284c7;"></i> Live Wanted</span>
        <span class="admin-stat-value">${liveWantedCount}</span>
      </div>
      <div class="admin-stat-card">
        <span class="admin-stat-label"><i class="fa-solid fa-id-card" style="color: #10b981;"></i> Students</span>
        <span class="admin-stat-value">${users.length}</span>
      </div>
    `;

    // Update tab badges
    const tabPendingCount = document.getElementById("tabPendingCount");
    const tabApprovedCount = document.getElementById("tabApprovedCount");
    const tabRejectedCount = document.getElementById("tabRejectedCount");
    const tabUsersCount = document.getElementById("tabUsersCount");
    if (tabPendingCount) tabPendingCount.textContent = pendingItems.length;
    if (tabApprovedCount) tabApprovedCount.textContent = approvedItems.length;
    if (tabRejectedCount) tabRejectedCount.textContent = rejectedItems.length;
    if (tabUsersCount) tabUsersCount.textContent = users.length;

    if (currentAdminTab === "users") {
      if (users.length === 0) {
        adminDashboardList.innerHTML = `<div class="admin-empty"><i class="fa-solid fa-users"></i><h4>No Registered Students Yet</h4></div>`;
        return;
      }
      adminDashboardList.innerHTML = users.map(u => `
        <div class="admin-item-card">
          <div class="admin-item-left">
            ${u.idCardPhoto
              ? `<img src="${u.idCardPhoto}" alt="ID Card" class="admin-item-thumb">`
              : `<div class="admin-item-icon-box wanted"><i class="fa-solid fa-user-graduate"></i></div>`
            }
            <div class="admin-item-meta">
              <div class="admin-badges-row">
                <span class="admin-type-badge listing">${u.campus}</span>
                <span class="admin-status-badge approved"><i class="fa-solid fa-circle-check"></i> ${u.idCardPhoto ? "ID Uploaded" : "Verified Peer"}</span>
              </div>
              <div class="admin-item-title">${u.name} (${u.studentId || "Student"})</div>
              <div class="admin-item-details">
                <strong>Dept:</strong> ${u.department} • <strong>Email:</strong> ${u.email} • <strong>Phone:</strong> ${u.phone}
              </div>
            </div>
          </div>
        </div>
      `).join("");
      return;
    }

    const listToShow =
      currentAdminTab === "pending" ? pendingItems :
      currentAdminTab === "approved" ? approvedItems :
      rejectedItems;

    if (listToShow.length === 0) {
      const emptyMsg =
        currentAdminTab === "pending"
          ? "All caught up! No posts waiting for approval."
          : currentAdminTab === "approved"
          ? "No approved posts found."
          : "No rejected posts.";
      adminDashboardList.innerHTML = `
        <div class="admin-empty">
          <i class="fa-solid fa-check-double"></i>
          <h4>${emptyMsg}</h4>
        </div>
      `;
      return;
    }

    adminDashboardList.innerHTML = listToShow.map(item => `
      <div class="admin-item-card">
        <div class="admin-item-left">
          ${item.image
            ? `<img src="${item.image}" alt="${item.title}" class="admin-item-thumb" onerror="this.src='https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80'">`
            : `<div class="admin-item-icon-box ${item.itemType === "donation" ? "donation" : "wanted"}">
                 <i class="fa-solid ${item.itemType === "donation" ? "fa-hand-holding-heart" : "fa-clipboard-question"}"></i>
               </div>`
          }
          <div class="admin-item-meta">
            <div class="admin-badges-row">
              <span class="admin-type-badge ${item.itemType}">${item.typeLabel}</span>
              <span class="admin-status-badge ${item.status}">${item.status.toUpperCase()}</span>
              <span style="font-size: 0.725rem; color: var(--text-light);"><i class="fa-regular fa-clock"></i> ${item.date}</span>
            </div>
            <div class="admin-item-title">${item.title}</div>
            <div class="admin-item-details">
              <div><strong>Info:</strong> ${item.subtitle}</div>
              <div><strong>Posted By:</strong> ${item.author}</div>
              <div style="margin-top: 0.25rem; color: var(--text-main);">"${item.note}"</div>
            </div>
          </div>
        </div>
        <div class="admin-item-actions">
          ${item.status !== "approved"
            ? `<button type="button" class="btn-approve" data-admin-action="approved" data-type="${item.itemType}" data-id="${item.id}">
                 <i class="fa-solid fa-check"></i> Approve
               </button>`
            : ""
          }
          ${item.status !== "rejected"
            ? `<button type="button" class="btn-reject" data-admin-action="rejected" data-type="${item.itemType}" data-id="${item.id}">
                 <i class="fa-solid fa-xmark"></i> Reject
               </button>`
            : ""
          }
          <button type="button" class="btn-delete-admin" data-admin-action="delete" data-type="${item.itemType}" data-id="${item.id}">
            <i class="fa-solid fa-trash-can"></i> Delete
          </button>
        </div>
      </div>
    `).join("");

    // Attach Approve / Reject / Delete handlers
    adminDashboardList.querySelectorAll("button[data-admin-action]").forEach(btn => {
      btn.addEventListener("click", () => {
        const action = btn.getAttribute("data-admin-action");
        const type = btn.getAttribute("data-type");
        const id = btn.getAttribute("data-id");

        if (type === "listing") {
          state.products = updateProductStatus(id, action);
          renderProducts();
        } else if (type === "wanted") {
          state.requests = updateRequestStatus(id, action);
          renderRequests();
        } else if (type === "donation") {
          updateDonationRequestStatus(id, action);
        }

        updateAdminBadges();
        renderAdminDashboard();

        const msg =
          action === "approved"
            ? "✅ Post approved and published live!"
            : action === "rejected"
            ? "🚫 Post rejected and hidden from public."
            : "🗑️ Post permanently deleted.";
        showToast(msg, action === "approved" ? "success" : "error");
      });
    });
  }

  // ==========================================================================
  // Student User Dashboard Controller
  // ==========================================================================
  let currentUserTab = "listings";

  function openUserDashboard() {
    const user = getCurrentUser();
    if (!user || !userDashboardModal) return;
    renderUserDashboard();
    userDashboardModal.classList.add("active");
  }

  document.querySelectorAll(".user-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".user-tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentUserTab = btn.getAttribute("data-user-tab");
      renderUserDashboard();
    });
  });

  function renderUserDashboard() {
    const user = getCurrentUser();
    if (!user || !userDashList || !userDashStatsGrid) return;

    if (userDashSubtitle) {
      userDashSubtitle.textContent = `${user.name} • ${user.campus} (${user.department || "Student"})`;
    }

    const myListings = getStoredProducts().filter(
      p => (p.sellerEmail && p.sellerEmail === user.email) || p.sellerName === user.name
    );
    const myRequests = getStoredRequests().filter(
      r => (r.submittedBy && r.submittedBy === user.email) || r.studentName.startsWith(user.name)
    );

    const pendingCount =
      myListings.filter(p => p.status === "pending").length +
      myRequests.filter(r => r.status === "pending").length;

    userDashStatsGrid.innerHTML = `
      <div class="admin-stat-card">
        <span class="admin-stat-label"><i class="fa-solid fa-tags" style="color: var(--primary);"></i> My Listings</span>
        <span class="admin-stat-value">${myListings.length}</span>
      </div>
      <div class="admin-stat-card">
        <span class="admin-stat-label"><i class="fa-solid fa-clipboard-question" style="color: #0284c7;"></i> My Wanted Posts</span>
        <span class="admin-stat-value">${myRequests.length}</span>
      </div>
      <div class="admin-stat-card ${pendingCount > 0 ? "highlight" : ""}">
        <span class="admin-stat-label"><i class="fa-solid fa-hourglass-half" style="color: #d97706;"></i> Pending Approval</span>
        <span class="admin-stat-value">${pendingCount}</span>
      </div>
    `;

    const tabListingsEl = document.getElementById("userTabListingsCount");
    const tabWantedEl = document.getElementById("userTabWantedCount");
    if (tabListingsEl) tabListingsEl.textContent = myListings.length;
    if (tabWantedEl) tabWantedEl.textContent = myRequests.length;

    if (currentUserTab === "profile") {
      userDashList.innerHTML = `
        <div class="admin-item-card">
          <div class="admin-item-left">
            ${user.idCardPhoto
              ? `<img src="${user.idCardPhoto}" alt="Student ID Card" class="admin-item-thumb" style="width: 110px; height: 80px;">`
              : `<div class="admin-item-icon-box wanted"><i class="fa-solid fa-id-card"></i></div>`
            }
            <div class="admin-item-meta">
              <div class="admin-badges-row">
                <span class="admin-status-badge approved"><i class="fa-solid fa-circle-check"></i> Verified Student Account</span>
              </div>
              <div class="admin-item-title">${user.name}</div>
              <div class="admin-item-details">
                <div><strong>University:</strong> ${user.campus}</div>
                <div><strong>Department:</strong> ${user.department || "N/A"} • <strong>Student ID:</strong> ${user.studentId || "N/A"}</div>
                <div><strong>Email:</strong> ${user.email} • <strong>WhatsApp:</strong> ${user.phone}</div>
              </div>
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (currentUserTab === "listings") {
      if (myListings.length === 0) {
        userDashList.innerHTML = `
          <div class="admin-empty">
            <i class="fa-solid fa-box-open" style="color: var(--primary);"></i>
            <h4>You haven't posted any listings yet</h4>
            <p style="font-size: 0.85rem; margin-top: 0.35rem;">Click "+ Post Listing" in the navbar to sell or donate an item.</p>
          </div>
        `;
        return;
      }

      userDashList.innerHTML = myListings.map(p => {
        const st = p.status || "approved";
        return `
          <div class="admin-item-card">
            <div class="admin-item-left">
              <img src="${p.image}" alt="${p.title}" class="admin-item-thumb" onerror="this.src='https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80'">
              <div class="admin-item-meta">
                <div class="admin-badges-row">
                  <span class="admin-type-badge listing">Marketplace</span>
                  <span class="admin-status-badge ${st}">${st === "pending" ? "⏳ Pending Admin Approval" : st === "approved" ? "✅ Approved & Live" : "🚫 Rejected"}</span>
                </div>
                <div class="admin-item-title">${p.title}</div>
                <div class="admin-item-details">
                  <strong>Price:</strong> ${p.price === 0 ? "Free (৳0)" : "৳" + p.price} • <strong>Campus:</strong> ${p.campus}
                </div>
              </div>
            </div>
            <div class="admin-item-actions">
              <button type="button" class="btn-delete-admin" data-user-del-type="listing" data-id="${p.id}">
                <i class="fa-solid fa-trash-can"></i> Remove
              </button>
            </div>
          </div>
        `;
      }).join("");
    } else {
      if (myRequests.length === 0) {
        userDashList.innerHTML = `
          <div class="admin-empty">
            <i class="fa-solid fa-clipboard-question" style="color: var(--primary);"></i>
            <h4>No Wanted / Wishlist posts yet</h4>
            <p style="font-size: 0.85rem; margin-top: 0.35rem;">Visit the Wanted Board and click "+ Post a Request" to ask peers for items you need.</p>
          </div>
        `;
        return;
      }

      userDashList.innerHTML = myRequests.map(r => {
        const st = r.status || "approved";
        return `
          <div class="admin-item-card">
            <div class="admin-item-left">
              <div class="admin-item-icon-box wanted"><i class="fa-solid fa-clipboard-question"></i></div>
              <div class="admin-item-meta">
                <div class="admin-badges-row">
                  <span class="admin-type-badge wanted">Wanted / Wishlist</span>
                  <span class="admin-status-badge ${st}">${st === "pending" ? "⏳ Pending Admin Approval" : st === "approved" ? "✅ Approved & Live" : "🚫 Rejected"}</span>
                </div>
                <div class="admin-item-title">${r.title}</div>
                <div class="admin-item-details">
                  <strong>Budget:</strong> ${r.budget || "Negotiable"} • <strong>Campus:</strong> ${r.campus}
                </div>
              </div>
            </div>
            <div class="admin-item-actions">
              <button type="button" class="btn-delete-admin" data-user-del-type="wanted" data-id="${r.id}">
                <i class="fa-solid fa-trash-can"></i> Remove
              </button>
            </div>
          </div>
        `;
      }).join("");
    }

    userDashList.querySelectorAll("button[data-user-del-type]").forEach(btn => {
      btn.addEventListener("click", () => {
        const type = btn.getAttribute("data-user-del-type");
        const id = btn.getAttribute("data-id");
        if (type === "listing") {
          state.products = updateProductStatus(id, "delete");
          renderProducts();
        } else {
          state.requests = updateRequestStatus(id, "delete");
          renderRequests();
        }
        updateAdminBadges();
        renderUserDashboard();
        showToast("Post removed from your dashboard.", "success");
      });
    });
  }

  // ==========================================================================
  // CampusBot AI Chatbot Integration (Smart Search + Platform Knowledge)
  // ==========================================================================
  const chatbotToggleBtn = document.getElementById("chatbotToggleBtn");
  const chatbotWindow = document.getElementById("chatbotWindow");
  const closeChatbotBtn = document.getElementById("closeChatbotBtn");
  const chatMessages = document.getElementById("chatMessages");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");

  function toggleChatbot() {
    if (!chatbotWindow) return;
    chatbotWindow.classList.toggle("active");
    if (chatbotWindow.classList.contains("active")) {
      setTimeout(() => chatInput && chatInput.focus(), 150);
    }
  }

  if (chatbotToggleBtn) chatbotToggleBtn.addEventListener("click", toggleChatbot);
  if (closeChatbotBtn) closeChatbotBtn.addEventListener("click", () => chatbotWindow.classList.remove("active"));

  // Knowledge Base Engine for Campus Circle
  function generateBotResponse(text) {
    const q = text.toLowerCase().trim();

    // 1. Greetings
    if (q.match(/\b(hi|hello|hey|salam|assalamu alaikum|kemon acho|kemon achen|halo)\b/)) {
      return "Hello! I'm CampusBot 🤖, your virtual assistant for Campus Circle. How can I help you today? You can ask me how to buy, how to sell, our free donation corner, or campus safety tips!";
    }

    // 2. Donation & Free Items
    if (q.includes("donat") || q.includes("free") || q.includes("dan") || q.includes("giveaway")) {
      return "🎁 <strong>Campus Donation Corner:</strong> Seniors and alumni donate academic essentials (textbooks, calculators, drafters, mattresses) 100% free (৳0) for juniors! Log into your student account, browse the <strong>'Donate & Free'</strong> section, and click <strong>'Request Free Item'</strong>.";
    }

    // 3. Company / What is Campus Circle
    if (q.includes("campus circle") || q.includes("about") || q.includes("company") || q.includes("ki") || q.includes("what is") || q.includes("platform")) {
      return "🎓 <strong>Campus Circle</strong> is a dedicated student-to-student peer marketplace platform across universities in Bangladesh. It empowers verified students to buy, sell, and request semester essentials directly on campus with <strong>0% commission</strong>!";
    }

    // 3b. Post Approval & Admin Dashboard
    if (q.includes("approv") || q.includes("pending") || q.includes("dashboard") || q.includes("moderat") || q.includes("review")) {
      return "🛡️ <strong>Post Approval System:</strong> Every new Marketplace listing, Wanted Board / Wishlist post, and Free Item request goes to the <strong>Admin Approval Dashboard</strong> first. Once an Admin approves it, the post goes live on the site immediately! Click <strong>Admin</strong> in the navbar (Demo Admin login available) to review pending posts.";
    }

    // 4. Selling / How to sell / Post ad
    if (q.includes("sell") || q.includes("bechbo") || q.includes("bikri") || q.includes("post") || q.includes("ad") || q.includes("kivabe sell")) {
      return "🏷️ <strong>To sell an item:</strong><br>1. Click the <strong>'+ Post Listing'</strong> button in the header.<br>2. Sign in or register with your university name and student ID card photo.<br>3. Fill in the title, price, condition, campus location, and photos.<br>4. Submit your post — once approved from the <strong>Admin Dashboard</strong>, it goes live immediately!";
    }

    // 5. Buying / How to buy
    if (q.includes("buy") || q.includes("kinbo") || q.includes("purchase") || q.includes("kivabe kinbo") || q.includes("order")) {
      return "🛍️ <strong>To buy an item:</strong><br>1. Search or filter by your University & category.<br>2. Click <strong>'View Details'</strong> on the item.<br>3. Contact the seller directly via <strong>WhatsApp Chat</strong> or phone call.<br>4. Agree to meet safely on campus (library gate, cafeteria, or dorm) to inspect the item and pay in cash or bKash.";
    }

    // 6. Commission / Fees
    if (q.includes("fee") || q.includes("cost") || q.includes("commission") || q.includes("charge") || q.includes("taka")) {
      return "💸 <strong>100% Free & Zero Commission!</strong> Campus Circle does not take any cut or fee from students. All transactions are direct peer-to-peer handovers between students.";
    }

    // 7. Safety / Fraud / Meetup
    if (q.includes("safe") || q.includes("safety") || q.includes("scam") || q.includes("fraud") || q.includes("nirapod") || q.includes("security")) {
      return "🛡️ <strong>Campus Safety Rules:</strong><br>• Always meet in broad daylight inside campus public spots (Central Library, Canteen, Hall Gate).<br>• Physically test and inspect the item before paying.<br>• Never send advance payment before seeing the item in person.<br>• Handover via cash or instant bKash/Nagad on the spot.";
    }

    // 8. Wanted Board / Requests
    if (q.includes("wanted") || q.includes("request") || q.includes("khujtechi") || q.includes("board") || q.includes("need")) {
      return "📢 <strong>Wanted Board:</strong> Can't find a textbook or gadget? Visit the <strong>'Wanted Board'</strong> section and click <strong>'+ Post a Request'</strong>. Other students in your hall or faculty who have that item can reach out and offer it to you!";
    }

    // 9. Universities
    if (q.includes("university") || q.includes("varsity") || q.includes("campus") || q.includes("bangladesh") || q.includes("du") || q.includes("buet") || q.includes("nsu")) {
      return "🏛️ <strong>Supported Campuses:</strong> Campus Circle covers all major public and private universities in Bangladesh, including DU, BUET, JU, RU, CU, SUST, KUET, RUET, CUET, BUP, NSU, BRACU, AIUB, UIU, IUB, EWU, AUST, DIU, Medical Colleges, and more!";
    }

    // 10. Login / Account
    if (q.includes("login") || q.includes("sign in") || q.includes("signup") || q.includes("register") || q.includes("account") || q.includes("id card")) {
      return "🔐 <strong>Student Account & ID Card:</strong> To ensure safety, students upload a photo of their Student ID or Registration Card during signup. Click <strong>'Sign Up'</strong> at the top right to join!";
    }

    // 11. Contact / Admin
    if (q.includes("contact") || q.includes("admin") || q.includes("support") || q.includes("help") || q.includes("mail")) {
      return "📩 <strong>Need Help or Admin Access?</strong> Click <strong>Admin</strong> in the top navbar and use <strong>Demo Admin</strong> (or <code>admin@campuscircle.edu</code>) to approve pending posts. For support, contact <strong>support@campuscircle.edu</strong>.";
    }

    // 12. Smart Live Inventory Search across approved listings & free donations
    const keywords = q.replace(/[^a-z0-9\s]/g, "").split(/\s+/).filter(w => w.length >= 3 && !["have", "any", "want", "find", "looking", "ache", "kothay", "price", "dam"].includes(w));
    if (keywords.length > 0) {
      const liveProducts = getStoredProducts().filter(p => !p.status || p.status === "approved");
      const matches = liveProducts.filter(p =>
        keywords.some(k => p.title.toLowerCase().includes(k) || p.category.toLowerCase().includes(k))
      );
      if (matches.length > 0) {
        const preview = matches.slice(0, 3).map(m => `• <strong>${m.title}</strong> — ৳${m.price} (${m.campus})`).join("<br>");
        return `🔍 I found <strong>${matches.length}</strong> live listing(s) matching your query:<br>${preview}<br><br>Scroll to the <strong>Marketplace</strong> section to view details or chat on WhatsApp!`;
      }
    }

    // Default intelligent fallback
    return "💡 That's a great question! Campus Circle is a university student marketplace for textbooks, calculators, cycles, and room gear. You can browse live items in the <strong>Marketplace</strong>, check free items in <strong>Donate &amp; Free</strong>, or post on the <strong>Wanted Board</strong> (all new posts go through Admin Approval). Can I help you search for a specific item?";
  }

  function appendChatMessage(sender, content) {
    const msgDiv = document.createElement("div");
    msgDiv.className = `chat-msg ${sender}`;
    msgDiv.innerHTML = content;
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function handleUserQuery(queryText) {
    if (!queryText.trim()) return;

    appendChatMessage("user", queryText);
    chatInput.value = "";

    // Show typing indicator
    const typingDiv = document.createElement("div");
    typingDiv.className = "typing-indicator";
    typingDiv.id = "botTyping";
    typingDiv.innerHTML = `
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    `;
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    setTimeout(() => {
      const typingEl = document.getElementById("botTyping");
      if (typingEl) typingEl.remove();

      const response = generateBotResponse(queryText);
      appendChatMessage("bot", response);
    }, 600);
  }

  if (chatForm) {
    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleUserQuery(chatInput.value);
    });
  }

  // Quick suggestion chips handler
  document.addEventListener("click", (e) => {
    const chip = e.target.closest(".chat-chip");
    if (!chip) return;
    const q = chip.getAttribute("data-query");
    if (q) handleUserQuery(q);
  });

  // ==========================================================================
  // Initial Boot
  // ==========================================================================
  updateAuthUI();
  updateAdminBadges();
  renderProducts();
  renderDonations();
  renderRequests();
});
