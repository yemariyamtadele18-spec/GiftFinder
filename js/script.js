javascript
const defaultGifts = [
    {
        name: "Personalized Mug",
        description: "A mug that can be personalized with a name or message.",
        image: "image/mug.jpg",
        occasions: ["Birthday", "Graduation", "Anniversary"],
        recipients: ["Friend", "Mother", "Father", "Partner"],
        budget: "Below 500 ETB",
        price: 450,
        vendor: "Gift Shop One"
    },
    {
        name: "Gift Basket",
        description: "A beautiful basket filled with different gift items.",
        image: "image/basket.jpg",
        occasions: ["Birthday", "Wedding", "Anniversary"],
        recipients: ["Friend", "Mother", "Father", "Partner"],
        budget: "1000 - 2000 ETB",
        price: 1500,
        vendor: "Gift Shop Two"
    },
    {
        name: "Graduation Frame",
        description: "A special photo frame for remembering graduation day.",
        image: "image/frame.jpg",
        occasions: ["Graduation"],
        recipients: ["Friend", "Brother", "Sister"],
        budget: "500 - 1000 ETB",
        price: 800,
        vendor: "Gift Shop Three"
    },
    {
        name: "Wristwatch",
        description: "A stylish wristwatch for someone special.",
        image: "image/watch.jpg",
        occasions: ["Birthday", "Graduation", "Anniversary"],
        recipients: ["Friend", "Father", "Partner"],
        budget: "1000 - 2000 ETB",
        price: 2000,
        vendor: "Gift Shop Three"
    },
    {
        name: "Flowers",
        description: "A lovely flower arrangement for special moments.",
        image: "image/flowers.jpg",
        occasions: ["Birthday", "Wedding", "Anniversary"],
        recipients: ["Mother", "Friend", "Partner"],
        budget: "500 - 1000 ETB",
        price: 500,
        vendor: "Gift Shop Two"
    },
    {
        name: "Customized Notebook",
        description: "A notebook with a personalized cover.",
        image: "image/notebook.jpg",
        occasions: ["Birthday", "Graduation"],
        recipients: ["Friend", "Brother", "Sister"],
        budget: "Below 500 ETB",
        price: 350,
        vendor: "Gift Shop One"
    },
    {
        name: "Perfume",
        description: "A beautiful fragrance for someone special.",
        image: "image/perfume.jpg",
        occasions: ["Birthday", "Anniversary"],
        recipients: ["Mother", "Father", "Partner"],
        budget: "1000 - 2000 ETB",
        price: 1200,
        vendor: "Gift Shop Three"
    },
    {
        name: "Jewelry",
        description: "A beautiful jewelry gift for a special person.",
        image: "image/jewelry.jpg",
        occasions: ["Birthday", "Wedding", "Anniversary"],
        recipients: ["Mother", "Sister", "Partner"],
        budget: "Above 2000 ETB",
        price: 2500,
        vendor: "Gift Shop Three"
    },
    {
        name: "Chocolate Box",
        description: "A delicious box of chocolates.",
        image: "image/chocolate.jpg",
        occasions: ["Birthday", "Anniversary"],
        recipients: ["Friend", "Mother", "Partner"],
        budget: "Below 500 ETB",
        price: 400,
        vendor: "Gift Shop Two"
    },
    {
        name: "Photo Album",
        description: "A photo album for keeping special memories.",
        image: "image/album.jpg",
        occasions: ["Birthday", "Graduation", "Anniversary"],
        recipients: ["Friend", "Mother", "Father"],
        budget: "500 - 1000 ETB",
        price: 750,
        vendor: "Gift Shop One"
    },
    {
        name: "Leather Wallet",
        description: "A useful and stylish leather wallet.",
        image: "image/wallet.jpg",
        occasions: ["Birthday", "Graduation"],
        recipients: ["Father", "Brother", "Partner"],
        budget: "500 - 1000 ETB",
        price: 900,
        vendor: "Gift Shop Three"
    },
    {
        name: "Home Decoration",
        description: "A decorative item to make a home more beautiful.",
        image: "image/decoration.jpg",
        occasions: ["Wedding", "Anniversary"],
        recipients: ["Mother", "Friend", "Partner"],
        budget: "1000 - 2000 ETB",
        price: 1800,
        vendor: "Gift Shop Two"
    }
];

const defaultVendors = [
    {
        name: "Gift Shop One",
        description: "Offers personalized gifts and creative items.",
        location: "",
        phone: "",
        email: ""
    },
    {
        name: "Gift Shop Two",
        description: "Offers gift baskets, flowers and chocolates.",
        location: "",
        phone: "",
        email: ""
    },
    {
        name: "Gift Shop Three",
        description: "Offers watches, jewelry and other special gifts.",
        location: "",
        phone: "",
        email: ""
    }
];

function loadData(key, fallback) {
    try {
        const savedData = localStorage.getItem(key);
        return savedData ? JSON.parse(savedData) : fallback;
    } catch (error) {
        return fallback;
    }
}

let gifts = loadData("giftFinderGifts", defaultGifts);
let vendors = loadData("giftFinderVendors", defaultVendors);
let deliveryPartners = loadData("giftFinderDeliveryPartners", []);
let deliveryOrders = loadData("giftFinderOrders", []);

let websiteInfo = loadData("giftFinderWebsiteInfo", {
    websiteName: "GiftFinder 🎁",
    aboutContent: "GiftFinder helps customers discover suitable gifts based on occasion, recipient and budget.",
    contactEmail: "",
    contactPhone: "",
    contactAddress: ""
});

function saveGifts() {
    localStorage.setItem("giftFinderGifts", JSON.stringify(gifts));
}

function saveVendors() {
    localStorage.setItem("giftFinderVendors", JSON.stringify(vendors));
}

function saveDeliveryPartners() {
    localStorage.setItem("giftFinderDeliveryPartners", JSON.stringify(deliveryPartners));
}

function saveDeliveryOrders() {
    localStorage.setItem("giftFinderOrders", JSON.stringify(deliveryOrders));
}

function saveWebsiteInfo() {
    localStorage.setItem("giftFinderWebsiteInfo", JSON.stringify(websiteInfo));
}

function displayGifts(giftList) {
    const giftContainer = document.getElementById("giftContainer");

    if (!giftContainer) {
        return;
    }

    giftContainer.innerHTML = "";

    const resultCount = document.getElementById("resultCount");
    const noResults = document.getElementById("noResults");

    if (resultCount) {
        resultCount.textContent = giftList.length + " gifts found";
    }

    if (noResults) {
        noResults.style.display = giftList.length === 0 ? "block" : "none";
    }

    giftList.forEach(function(gift) {
        const card = document.createElement("div");
        card.className = "gift-card";

        const image = document.createElement("img");
        image.src = gift.image;
        image.alt = gift.name;

        const title = document.createElement("h3");
        title.textContent = gift.name;

        const description = document.createElement("p");
        description.textContent = gift.description;

        const price = document.createElement("p");
        price.textContent = "Price: " + gift.price + " ETB";

        const vendor = document.createElement("p");
        vendor.textContent = "Vendor: " + gift.vendor;

        const button = document.createElement("button");
        button.textContent = "Order This Gift";
        button.type = "button";
        button.addEventListener("click", function() {
            showOrderForm(gift.name);
        });

        card.appendChild(image);
        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(price);
        card.appendChild(vendor);
        card.appendChild(button);

        giftContainer.appendChild(card);
    });
}

function filterGifts() {
    const occasion = document.getElementById("occasion");
    const recipient = document.getElementById("recipient");
    const budget = document.getElementById("budget");
    const searchInput = document.getElementById("searchInput");

    const selectedOccasion = occasion ? occasion.value : "";
    const selectedRecipient = recipient ? recipient.value : "";
    const selectedBudget = budget ? budget.value : "";
    const searchText = searchInput ? searchInput.value.toLowerCase() : "";

    const filteredGifts = gifts.filter(function(gift) {
        const matchesOccasion =
            !selectedOccasion || gift.occasions.includes(selectedOccasion);

        const matchesRecipient =
            !selectedRecipient || gift.recipients.includes(selectedRecipient);

        const matchesBudget =
            !selectedBudget || gift.budget === selectedBudget;

        const matchesSearch =
            !searchText ||
            gift.name.toLowerCase().includes(searchText) ||
            gift.description.toLowerCase().includes(searchText) ||
            gift.vendor.toLowerCase().includes(searchText);

        return matchesOccasion && matchesRecipient && matchesBudget && matchesSearch;
    });

    displayGifts(filteredGifts);
}

function resetFilters() {
    ["occasion", "recipient", "budget", "searchInput"].forEach(function(id) {
        const element = document.getElementById(id);

        if (element) {
            element.value = "";
        }
    });

    displayGifts(gifts);
}

function searchFromHome() {
    const searchInput = document.getElementById("homeSearch");

    if (searchInput) {
        localStorage.setItem("giftFinderSearch", searchInput.value);
        window.location.href = "gifts.html";
    }
}

function searchFromAbout() {
    const searchInput = document.getElementById("aboutSearch");

    if (searchInput) {
        localStorage.setItem("giftFinderSearch", searchInput.value);
        window.location.href = "gifts.html";
    }
}

function searchFromVendors() {
    const searchInput = document.getElementById("vendorSearch");

    if (searchInput) {
        localStorage.setItem("giftFinderSearch", searchInput.value);
        window.location.href = "gifts.html";
    }
}

function searchFromContact() {
    const searchInput = document.getElementById("contactSearch");

    if (searchInput) {
        localStorage.setItem("giftFinderSearch", searchInput.value);
        window.location.href = "gifts.html";
    }
}

function searchOccasion(occasion) {
    localStorage.setItem("giftFinderOccasion", occasion);
    window.location.href = "gifts.html";
}

function searchVendor(vendorName) {
    localStorage.setItem("giftFinderVendor", vendorName);
    window.location.href = "gifts.html";
}

function showVendorProducts(vendorName) {
    const section = document.getElementById("vendorProductsSection");
    const title = document.getElementById("vendorProductsTitle");
    const container = document.getElementById("vendorProductsContainer");

    if (!section || !container) {
        searchVendor(vendorName);
        return;
    }

    const vendorGifts = gifts.filter(function(gift) {
        return gift.vendor === vendorName;
    });

    title.textContent = "Products from " + vendorName;
    container.innerHTML = "";

    vendorGifts.forEach(function(gift) {
        const card = document.createElement("div");
        card.className = "gift-card";

        const image = document.createElement("img");
        image.src = gift.image;
        image.alt = gift.name;

        const name = document.createElement("h3");
        name.textContent = gift.name;

        const description = document.createElement("p");
        description.textContent = gift.description;

        const price = document.createElement("p");
        price.textContent = "Price: " + gift.price + " ETB";

        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "Order This Gift";
        button.addEventListener("click", function() {
            showOrderForm(gift.name);
        });

        card.appendChild(image);
        card.appendChild(name);
        card.appendChild(description);
        card.appendChild(price);
        card.appendChild(button);

        container.appendChild(card);
    });

    section.style.display = "block";
    section.scrollIntoView({ behavior: "smooth" });
}

function initializeGiftPage() {
    const occasion = document.getElementById("occasion");
    const recipient = document.getElementById("recipient");
    const budget = document.getElementById("budget");
    const searchInput = document.getElementById("searchInput");

    const savedOccasion = localStorage.getItem("giftFinderOccasion");
    const savedVendor = localStorage.getItem("giftFinderVendor");
    const savedSearch = localStorage.getItem("giftFinderSearch");

    if (occasion && savedOccasion) {
        occasion.value = savedOccasion;
        localStorage.removeItem("giftFinderOccasion");
    }

    if (searchInput && savedSearch) {
        searchInput.value = savedSearch;
        localStorage.removeItem("giftFinderSearch");
    }

    if (savedVendor) {
        const vendorGifts = gifts.filter(function(gift) {
            return gift.vendor === savedVendor;
        });

        localStorage.removeItem("giftFinderVendor");
        displayGifts(vendorGifts);
    } else {
        displayGifts(gifts);
    }

    [occasion, recipient, budget, searchInput].forEach(function(element) {
        if (element) {
            element.addEventListener("change", filterGifts);
            element.addEventListener("input", filterGifts);
        }
    });
}

function showOrderForm(giftName) {
    const orderSection = document.getElementById("orderSection");
    const selectedGiftDetails = document.getElementById("selectedGiftDetails");

    const selectedGift = gifts.find(function(gift) {
        return gift.name === giftName;
    });

    if (!selectedGift || !orderSection) {
        return;
    }

    if (selectedGiftDetails) {
        selectedGiftDetails.textContent =
            selectedGift.name + " - " + selectedGift.price + " ETB";
    }

    const hiddenGift = document.getElementById("selectedGift");

    if (hiddenGift) {
        hiddenGift.value = selectedGift.name;
    }

    orderSection.style.display = "block";
    orderSection.scrollIntoView({ behavior: "smooth" });
}

function populateDeliveryPartnerOptions() {
    const partnerSelect = document.getElementById("deliveryPartner");

    if (!partnerSelect) {
        return;
    }

    partnerSelect.innerHTML = "";

    const firstOption = document.createElement("option");
    firstOption.value = "";
    firstOption.textContent = "Choose a delivery partner";
    partnerSelect.appendChild(firstOption);

    deliveryPartners.forEach(function(partner) {
        const option = document.createElement("option");
        option.value = partner.name;
        option.textContent = partner.name;
        partnerSelect.appendChild(option);
    });
}

const orderForm = document.getElementById("orderForm");

if (orderForm) {
    populateDeliveryPartnerOptions();

    orderForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const giftName =
            document.getElementById("selectedGift")?.value ||
            document.getElementById("selectedGiftDetails")?.textContent.split(" - ")[0];

        const customerName = document.getElementById("orderName")?.value;
        const customerPhone = document.getElementById("orderPhone")?.value;
        const quantity = Number(document.getElementById("orderQuantity")?.value || 1);
        const address = document.getElementById("orderAddress")?.value;
        const deliveryOption = document.getElementById("deliveryOption")?.value || "";
        const deliveryPartner = document.getElementById("deliveryPartner")?.value || "";

        const selectedGift = gifts.find(function(gift) {
            return gift.name === giftName;
        });

        if (!selectedGift) {
            return;
        }

        const order = {
            orderId: "GF" + Date.now(),
            giftName: selectedGift.name,
            customerName: customerName,
            customerPhone: customerPhone,
            quantity: quantity,
            totalPrice: selectedGift.price * quantity,
            address: address,
            deliveryOption: deliveryOption,
            deliveryPartner: deliveryPartner,
            vendor: selectedGift.vendor,
            status: "Order received"
        };

        deliveryOrders.push(order);
        saveDeliveryOrders();

        const confirmation = document.getElementById("orderConfirmation");

        if (confirmation) {
            confirmation.textContent =
                "Your order was received! Your order ID is " + order.orderId;
        }

        orderForm.reset();
        populateDeliveryPartnerOptions();
    });
}

function trackDelivery() {
    const orderIdInput = document.getElementById("trackingOrderId");
    const trackingResult = document.getElementById("trackingResult");

    if (!orderIdInput || !trackingResult) {
        return;
    }

    const orderId = orderIdInput.value.trim();

    const order = deliveryOrders.find(function(item) {
        return item.orderId === orderId;
    });

    if (order) {
        trackingResult.textContent =
            "Gift: " + order.giftName +
            " | Delivery Partner: " + (order.deliveryPartner || "Not assigned") +
            " | Status: " + order.status;
    } else {
        trackingResult.textContent = "Order not found. Please check your order ID.";
    }
}

function updateDeliveryStatus() {
    const orderId = document.getElementById("statusOrderId")?.value.trim();
    const newStatus = document.getElementById("newDeliveryStatus")?.value;
    const message = document.getElementById("statusUpdateMessage");

    const order = deliveryOrders.find(function(item) {
        return item.orderId === orderId;
    });

    if (!order) {
        if (message) {
            message.textContent = "Order not found.";
        }
        return;
    }

    order.status = newStatus;
    saveDeliveryOrders();

    if (message) {
        message.textContent = "Delivery status updated successfully.";
    }
}

function applyWebsiteInformation() {
    const title = document.getElementById("siteTitle");
    const about = document.getElementById("aboutText");
    const email = document.getElementById("contactEmailDisplay");
    const phone = document.getElementById("contactPhoneDisplay");
    const address = document.getElementById("contactAddressDisplay");

    if (title) title.textContent = websiteInfo.websiteName;
    if (about) about.textContent = websiteInfo.aboutContent;
    if (email) email.textContent = websiteInfo.contactEmail;
    if (phone) phone.textContent = websiteInfo.contactPhone;
    if (address) address.textContent = websiteInfo.contactAddress;
}

function initializeAdminPage() {
    initializeWebsiteInformationForm();
    initializeVendorForm();
    initializeGiftAdminForm();
    initializeDeliveryPartnerForm();

    displayAdminVendors();
    displayAdminGifts();
    displayAdminDeliveryPartners();

    populateAdminGiftVendors();
}


function initializeWebsiteInformationForm() {
    const form = document.getElementById("websiteInfoForm");

    if (!form) {
        return;
    }

    document.getElementById("websiteName").value = websiteInfo.websiteName;
    document.getElementById("aboutContent").value = websiteInfo.aboutContent;
    document.getElementById("adminContactEmail").value = websiteInfo.contactEmail;
    document.getElementById("adminContactPhone").value = websiteInfo.contactPhone;
    document.getElementById("adminContactAddress").value = websiteInfo.contactAddress;

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        websiteInfo = {
            websiteName: document.getElementById("websiteName").value,
            aboutContent: document.getElementById("aboutContent").value,
            contactEmail: document.getElementById("adminContactEmail").value,
            contactPhone: document.getElementById("adminContactPhone").value,
            contactAddress: document.getElementById("adminContactAddress").value
        };

        saveWebsiteInfo();

        const message = document.getElementById("websiteInfoMessage");

        if (message) {
            message.textContent = "Website information saved successfully.";
        }
    });
}

function initializeVendorForm() {
    const form = document.getElementById("vendorForm");

    if (!form) {
        return;
    }

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const editingIndex = document.getElementById("editingVendorIndex").value;

        const vendor = {
            name: document.getElementById("vendorName").value.trim(),
            description: document.getElementById("vendorDescription").value.trim(),
            location: document.getElementById("vendorLocation").value.trim(),
            phone: document.getElementById("vendorPhone").value.trim(),
            email: document.getElementById("vendorEmail").value.trim()
        };

        if (!vendor.name) {
            return;
        }

        if (editingIndex !== "") {
            vendors[Number(editingIndex)] = vendor;
        } else {
            vendors.push(vendor);
        }

        gifts.forEach(function(gift) {
            if (editingIndex !== "" && gift.vendor === document.getElementById("oldVendorName").value) {
                gift.vendor = vendor.name;
            }
        });

        saveVendors();
        saveGifts();

        form.reset();
        document.getElementById("editingVendorIndex").value = "";
        document.getElementById("oldVendorName").value = "";

        displayAdminVendors();
        displayAdminGifts();
        populateAdminGiftVendors();

        const message = document.getElementById("vendorMessage");

        if (message) {
            message.textContent = "Vendor information saved successfully.";
        }
    });
}

function displayAdminVendors() {
    const container = document.getElementById("adminVendorList");

    if (!container) {
        return;
    }

    container.innerHTML = "";

    vendors.forEach(function(vendor, index) {
        const card = document.createElement("div");
        card.className = "admin-item";

        const details = document.createElement("p");
        details.textContent =
            vendor.name + " | " + vendor.description +
            " | " + vendor.location + " | " + vendor.phone +
            " | " + vendor.email;

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.type = "button";
        editButton.addEventListener("click", function() {
            editVendor(index);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";
        deleteButton.addEventListener("click", function() {
            deleteVendor(index);
        });

        card.appendChild(details);
        card.appendChild(editButton);
        card.appendChild(deleteButton);
        container.appendChild(card);
    });
}

function editVendor(index) {
    const vendor = vendors[index];

    document.getElementById("vendorName").value = vendor.name;
    document.getElementById("vendorDescription").value = vendor.description;
    document.getElementById("vendorLocation").value = vendor.location;
    document.getElementById("vendorPhone").value = vendor.phone;
    document.getElementById("vendorEmail").value = vendor.email;
    document.getElementById("editingVendorIndex").value = index;
    document.getElementById("oldVendorName").value = vendor.name;

    document.getElementById("vendorForm").scrollIntoView({ behavior: "smooth" });
}

function deleteVendor(index) {
    const vendorName = vendors[index].name;

    const hasProducts = gifts.some(function(gift) {
        return gift.vendor === vendorName;
    });

    if (hasProducts) {
        alert("This vendor has gift listings. Reassign or remove those gifts before deleting the vendor.");
        return;
    }

    vendors.splice(index, 1);
    saveVendors();
    displayAdminVendors();
    populateAdminGiftVendors();
}

function populateAdminGiftVendors() {
    const select = document.getElementById("adminGiftVendor");

    if (!select) {
        return;
    }

    select.innerHTML = "";

    vendors.forEach(function(vendor) {
        const option = document.createElement("option");
        option.value = vendor.name;
        option.textContent = vendor.name;
        select.appendChild(option);
    });
}

function initializeGiftAdminForm() {
    const form = document.getElementById("adminGiftForm");

    if (!form) {
        return;
    }

    populateAdminGiftVendors();

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const editingIndex = document.getElementById("editingGiftIndex").value;

        const gift = {
            name: document.getElementById("adminGiftName").value.trim(),
            description: document.getElementById("adminGiftDescription").value.trim(),
            image: document.getElementById("adminGiftImage").value.trim(),
            price: Number(document.getElementById("adminGiftPrice").value),
            budget: document.getElementById("adminGiftBudget").value,
            vendor: document.getElementById("adminGiftVendor").value,
            occasions: document.getElementById("adminGiftOccasions").value.split(",").map(function(item) {
                return item.trim();
            }).filter(Boolean),
            recipients: document.getElementById("adminGiftRecipients").value.split(",").map(function(item) {
                return item.trim();
            }).filter(Boolean)
        };

        if (!gift.name || !gift.vendor || gift.price < 0) {
            return;
        }

        if (editingIndex !== "") {
            gifts[Number(editingIndex)] = gift;
        } else {
            gifts.push(gift);
        }

        saveGifts();
        form.reset();
        document.getElementById("editingGiftIndex").value = "";

        displayAdminGifts();

        const message = document.getElementById("adminGiftMessage");

        if (message) {
            message.textContent = "Gift listing saved successfully.";
        }
    });
}

function displayAdminGifts() {
    const container = document.getElementById("adminGiftList");

    if (!container) {
        return;
    }

    container.innerHTML = "";

    gifts.forEach(function(gift, index) {
        const card = document.createElement("div");
        card.className = "admin-item";

        const details = document.createElement("p");
        details.textContent =
            gift.name + " | " + gift.price + " ETB | " + gift.vendor;

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.type = "button";
        editButton.addEventListener("click", function() {
            editGift(index);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";
        deleteButton.addEventListener("click", function() {
            deleteGift(index);
        });

        card.appendChild(details);
        card.appendChild(editButton);
        card.appendChild(deleteButton);
        container.appendChild(card);
    });
}

function editGift(index) {
    const gift = gifts[index];

    document.getElementById("adminGiftName").value = gift.name;
    document.getElementById("adminGiftDescription").value = gift.description;
    document.getElementById("adminGiftImage").value = gift.image;
    document.getElementById("adminGiftPrice").value = gift.price;
    document.getElementById("adminGiftBudget").value = gift.budget;
    document.getElementById("adminGiftVendor").value = gift.vendor;
    document.getElementById("adminGiftOccasions").value = gift.occasions.join(", ");
    document.getElementById("adminGiftRecipients").value = gift.recipients.join(", ");
    document.getElementById("editingGiftIndex").value = index;

    document.getElementById("adminGiftForm").scrollIntoView({ behavior: "smooth" });
}

function deleteGift(index) {
    gifts.splice(index, 1);
    saveGifts();
    displayAdminGifts();
}

function initializeDeliveryPartnerForm() {
    const form = document.getElementById("deliveryPartnerForm");

    if (!form) {
        return;
    }

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const editingIndex = document.getElementById("editingPartnerIndex").value;

        const partner = {
            name: document.getElementById("deliveryPartnerName").value.trim(),
            phone: document.getElementById("deliveryPartnerPhone").value.trim(),
            email: document.getElementById("deliveryPartnerEmail").value.trim(),
            serviceArea: document.getElementById("deliveryPartnerArea").value.trim()
        };

        if (!partner.name) {
            return;
        }

        if (editingIndex !== "") {
            const oldName = deliveryPartners[Number(editingIndex)].name;

            deliveryPartners[Number(editingIndex)] = partner;

            deliveryOrders.forEach(function(order) {
                if (order.deliveryPartner === oldName) {
                    order.deliveryPartner = partner.name;
                }
            });

            saveDeliveryOrders();
        } else {
            deliveryPartners.push(partner);
        }

        saveDeliveryPartners();

        form.reset();
        document.getElementById("editingPartnerIndex").value = "";

        displayAdminDeliveryPartners();
        populateDeliveryPartnerOptions();

        const message = document.getElementById("deliveryPartnerMessage");

        if (message) {
            message.textContent = "Delivery partner information saved successfully.";
        }
    });
}

function displayAdminDeliveryPartners() {
    const container = document.getElementById("adminDeliveryPartnerList");

    if (!container) {
        return;
    }

    container.innerHTML = "";

    deliveryPartners.forEach(function(partner, index) {
        const card = document.createElement("div");
        card.className = "admin-item";

        const details = document.createElement("p");
        details.textContent =
            partner.name + " | " + partner.phone +
            " | " + partner.email + " | " + partner.serviceArea;

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.type = "button";
        editButton.addEventListener("click", function() {
            editDeliveryPartner(index);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";
        deleteButton.addEventListener("click", function() {
            deleteDeliveryPartner(index);
        });

        card.appendChild(details);
        card.appendChild(editButton);
        card.appendChild(deleteButton);
        container.appendChild(card);
    });
}

function editDeliveryPartner(index) {
    const partner = deliveryPartners[index];

    document.getElementById("deliveryPartnerName").value = partner.name;
    document.getElementById("deliveryPartnerPhone").value = partner.phone;
    document.getElementById("deliveryPartnerEmail").value = partner.email;
    document.getElementById("deliveryPartnerArea").value = partner.serviceArea;
    document.getElementById("editingPartnerIndex").value = index;

    document.getElementById("deliveryPartnerForm").scrollIntoView({ behavior: "smooth" });
}

function deleteDeliveryPartner(index) {
    const partnerName = deliveryPartners[index].name;

    const hasOrders = deliveryOrders.some(function(order) {
        return order.deliveryPartner === partnerName;
    });

    if (hasOrders) {
        alert("This delivery partner is assigned to an order and cannot be deleted yet.");
        return;
    }

    deliveryPartners.splice(index, 1);
    saveDeliveryPartners();
    displayAdminDeliveryPartners();
    populateDeliveryPartnerOptions();
}

function displayVendors() {
    const container = document.getElementById("vendorList");

    if (!container) {
        return;
    }

    container.innerHTML = "";

    vendors.forEach(function(vendor) {
        const card = document.createElement("div");
        card.className = "vendor-card";

        const name = document.createElement("h3");
        name.textContent = vendor.name;

        const description = document.createElement("p");
        description.textContent = vendor.description;

        const location = document.createElement("p");
        location.textContent = "Location: " + vendor.location;

        const phone = document.createElement("p");
        phone.textContent = "Contact: " + vendor.phone;

        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "View Products";
        button.addEventListener("click", function() {
            showVendorProducts(vendor.name);
        });

        card.appendChild(name);
        card.appendChild(description);
        card.appendChild(location);
        card.appendChild(phone);
        card.appendChild(button);

        container.appendChild(card);
    });
}

function initializeContactForm() {
    const contactForm = document.getElementById("contactForm");

    if (!contactForm) {
        return;
    }

    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const message = document.getElementById("contactMessage");

        if (message) {
            message.textContent = "Thank you for contacting GiftFinder!";
        }

        contactForm.reset();
    });
}

function initializeAdminLogin() {
    const loginForm = document.getElementById("adminLoginForm");

    if (!loginForm) {
        return;
    }

    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const username = document.getElementById("adminUsername").value;
        const password = document.getElementById("adminPassword").value;
        const message = document.getElementById("loginMessage");

        if (username === "admin" && password === "GiftFinder123") {
            window.location.href = "admin-dashboard.html";
        } else {
            message.textContent = "Incorrect username or password.";
        }
    });
}

document.addEventListener("DOMContentLoaded", function() {
    applyWebsiteInformation();
    initializeGiftPage();
    initializeAdminPage();
    initializeAdminLogin();
    displayVendors();
    populateDeliveryPartnerOptions();
    initializeContactForm();
});
