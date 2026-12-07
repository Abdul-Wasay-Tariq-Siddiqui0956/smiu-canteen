/* SMIU Canteen front-end demo — JavaScript + jQuery + Bootstrap 5 */
const menuItems = [
  {id:1,name:"Chicken Biryani",category:"Meals",price:250,emoji:"🍛",image:"assets/menu/chicken-biryani.jpg",desc:"Spicy Karachi-style biryani with raita."},
  {id:2,name:"Daal Chawal",category:"Meals",price:150,emoji:"🍚",image:"assets/menu/daal-chawal.jpg",desc:"Homestyle daal with steamed rice."},
  {id:3,name:"Aloo Paratha",category:"Meals",price:120,emoji:"🫓",image:"assets/menu/aloo-paratha.jpg",desc:"Crispy paratha stuffed with spiced aloo."},
  {id:4,name:"Chicken Roll",category:"Meals",price:200,emoji:"🌯",image:"assets/menu/chicken-roll.jpg",desc:"Paratha roll with chicken tikka filling."},
  {id:5,name:"Samosa (2 pcs)",category:"Snacks",price:60,emoji:"🥟",image:"assets/menu/samosa.jpg",desc:"Crispy samosas with chutney."},
  {id:6,name:"Chicken Burger",category:"Snacks",price:220,emoji:"🍔",image:"assets/menu/chicken-burger.jpg",desc:"Juicy zinger-style burger."},
  {id:7,name:"French Fries",category:"Snacks",price:130,emoji:"🍟",image:"assets/menu/french-fries.jpg",desc:"Hot salted fries with ketchup."},
  {id:8,name:"Club Sandwich",category:"Snacks",price:180,emoji:"🥪",image:"assets/menu/club-sandwich.jpg",desc:"Triple-layer chicken club sandwich."},
  {id:9,name:"Chana Chaat",category:"Snacks",price:100,emoji:"🥗",image:"assets/menu/chana-chaat.jpg",desc:"Tangy chickpea chaat with onions."},
  {id:10,name:"Doodh Patti Chai",category:"Drinks",price:50,emoji:"☕",image:"assets/menu/doodh-patti-chai.jpg",desc:"Strong, creamy Pakistani tea."},
  {id:11,name:"Cold Drink",category:"Drinks",price:80,emoji:"🥤",image:"assets/menu/cold-drink.jpg",desc:"Chilled 345ml soft drink."},
  {id:12,name:"Mango Shake",category:"Drinks",price:160,emoji:"🥭",image:"assets/menu/mango-shake.jpg",desc:"Thick shake with real mango pulp."},
  {id:13,name:"Sweet Lassi",category:"Drinks",price:120,emoji:"🥛",image:"assets/menu/sweet-lassi.jpg",desc:"Cold, creamy sweet lassi."},
  {id:14,name:"Gulab Jamun",category:"Desserts",price:90,emoji:"🍡",image:"assets/menu/gulab-jamun.jpg",desc:"Soft jamuns soaked in sugar syrup."},
  {id:15,name:"Kheer",category:"Desserts",price:100,emoji:"🍮",image:"assets/menu/kheer.jpg",desc:"Creamy rice pudding with nuts."},
  {id:16,name:"Ice Cream Cup",category:"Desserts",price:110,emoji:"🍨",image:"assets/menu/ice-cream-cup.jpg",desc:"Two scoops of your choice."}
];
let cart=[],activeCategory="all",searchText="",sortMode="default";
function formatPrice(amount){return "Rs. "+Number(amount).toLocaleString("en-PK");}
function findItem(id){return menuItems.find(item=>item.id===id);}
function calculateTotal(entries){return entries.reduce((sum,e)=>sum+findItem(e.id).price*e.qty,0);}
function calculateItemCount(entries){return entries.reduce((sum,e)=>sum+e.qty,0);}
function getFilteredItems(category,text,sort){let result=menuItems.filter(item=>(category==="all"||item.category===category)&&(`${item.name} ${item.desc} ${item.category}`).toLowerCase().includes(text.toLowerCase()));if(sort==="low")result.sort((a,b)=>a.price-b.price);if(sort==="high")result.sort((a,b)=>b.price-a.price);if(sort==="name")result.sort((a,b)=>a.name.localeCompare(b.name));return result;}
function renderMenu(){const items=getFilteredItems(activeCategory,searchText,sortMode),$grid=$("#menuGrid");$grid.empty();$("#resultCount").text(items.length+" items");if(!items.length){$("#noResults").fadeIn(150);return;}$("#noResults").hide();items.forEach(item=>{$grid.append(`<div class="col-12 col-sm-6 col-lg-3 menu-col"><article class="card menu-card shadow-sm"><div class="food-visual"><img class="food-image" src="${item.image}" alt="${item.name}" loading="lazy" decoding="async"></div><div class="card-body d-flex flex-column"><span class="badge align-self-start">${item.category}</span><h3 class="card-title">${item.name}</h3><p class="card-text">${item.desc}</p><div class="d-flex justify-content-between align-items-center mt-auto"><span class="price">${formatPrice(item.price)}</span><button class="btn btn-success btn-sm add-btn" type="button" data-id="${item.id}" aria-label="Add ${item.name} to cart">+ Add</button></div></div></article></div>`);});$(".menu-col").each(function(i){$(this).hide().delay(i*25).fadeIn(180);});}
function updateSummary(){const total=calculateTotal(cart),count=calculateItemCount(cart);$("#cartBadge").text(count);$("#cartTotal,#modalTotal").text(formatPrice(total));$("#cartEmpty").toggle(cart.length===0);$("#checkoutBtn,#clearCartBtn").prop("disabled",cart.length===0);$("#checkoutBtn").attr("title",cart.length?"Continue to checkout":"Add items first");}
function renderCart(){const $list=$("#cartItems").empty();cart.forEach(entry=>{const item=findItem(entry.id);$list.append(`<li class="list-group-item cart-row d-flex align-items-center justify-content-between px-0" data-id="${item.id}"><div class="me-2"><div class="fw-semibold">${item.emoji} ${item.name}</div><small class="text-muted">${formatPrice(item.price)} each</small></div><div class="d-flex align-items-center gap-1"><button class="btn btn-outline-secondary btn-sm qty-btn" data-id="${item.id}" data-delta="-1" aria-label="Decrease ${item.name}">−</button><span class="qty-text">${entry.qty}</span><button class="btn btn-outline-secondary btn-sm qty-btn" data-id="${item.id}" data-delta="1" aria-label="Increase ${item.name}">+</button><button class="btn btn-outline-danger btn-sm remove-btn ms-1" data-id="${item.id}" title="Remove ${item.name}" aria-label="Remove ${item.name}">×</button></div></li>`);});updateSummary();}
function addToCart(id){const item=findItem(id);if(!item)return;const existing=cart.find(e=>e.id===id);if(existing)existing.qty++;else cart.push({id,qty:1});renderCart();$("#cartBadge").stop(true).animate({fontSize:"1.2em"},100).animate({fontSize:".7em"},100);$("#cartToast").toast("show");}
function changeQuantity(id,delta){const entry=cart.find(e=>e.id===id);if(!entry)return;entry.qty+=delta;if(entry.qty<=0)cart=cart.filter(e=>e.id!==id);renderCart();}
function removeFromCart(id){const $row=$(`.cart-row[data-id="${id}"]`);$row.fadeOut(180,function(){cart=cart.filter(e=>e.id!==id);renderCart();});}
function validateEmail(value){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());}
function validateCheckout(name,email,phone){const errors={};if(!name.trim())errors.name="Please enter your name.";if(!email.trim())errors.email="Email cannot be empty.";else if(!validateEmail(email))errors.email="Please enter a valid email address.";if(!phone.trim())errors.phone="Please enter your phone number.";else if(!/^[+\d][\d\s()+-]{7,19}$/.test(phone.trim()))errors.phone="Please enter a valid phone number.";return errors;}
function updateThemeToggle(theme){const nextTheme=theme==="dark"?"light":"dark",label=`Switch to ${nextTheme} theme`;$("#themeToggle, #navbarThemeToggle").text(theme==="dark"?"☀":"☾").attr({"aria-label":label,title:label});}
function clearErrors(){$("#checkoutForm .form-control").removeClass("is-invalid");$("#checkoutForm .invalid-feedback").text("");$("#formMessage").hide();}
function showError(field,errorId,message){$("#"+field).addClass("is-invalid");$("#"+errorId).text(message);}
$(document).ready(function(){
  renderMenu();renderCart();
  // Keep the selected theme between page visits.
  const savedTheme=localStorage.getItem("smiu-theme"),initialTheme=savedTheme==="dark"?"dark":"light";$("html").attr("data-bs-theme",initialTheme);updateThemeToggle(initialTheme);
  const mainNav=document.getElementById("mainNav");
  mainNav.addEventListener("show.bs.offcanvas",function(){$("#mainNavToggle").attr("aria-expanded","true");$("body").addClass("nav-sidebar-open");});
  mainNav.addEventListener("hidden.bs.offcanvas",function(){$("#mainNavToggle").attr("aria-expanded","false");$("body").removeClass("nav-sidebar-open");});
  $("#menuGrid").on("click",".add-btn",function(){addToCart(Number($(this).data("id")));});
  $("#cartItems").on("click",".qty-btn",function(){changeQuantity(Number($(this).data("id")),Number($(this).data("delta")));});
  $("#cartItems").on("click",".remove-btn",function(){removeFromCart(Number($(this).data("id")));});
  $("#clearCartBtn").on("click",function(){cart=[];renderCart();});
  $("#searchInput").on("input",function(){searchText=$(this).val();renderMenu();});
  $("#sortSelect").on("change",function(){sortMode=$(this).val();renderMenu();});
  $("#categoryButtons").on("click",".filter-btn",function(){activeCategory=$(this).data("category");$(".filter-btn").removeClass("active");$(this).addClass("active");renderMenu();});
  $("#menuGrid").on("mouseenter",".menu-card",function(){$(this).addClass("hovered");}).on("mouseleave",".menu-card",function(){$(this).removeClass("hovered");});
  $("#specialBtn").on("click",function(){$("#specialBox").slideToggle(250);});
  $("#themeToggle, #navbarThemeToggle").on("click",function(){const next=$("html").attr("data-bs-theme")==="light"?"dark":"light";$("html").attr("data-bs-theme",next);localStorage.setItem("smiu-theme",next);updateThemeToggle(next);});
  $("#checkoutForm .form-control").on("input",function(){$(this).removeClass("is-invalid");});
  $("#checkoutModal").on("show.bs.modal",function(){clearErrors();updateSummary();});
  $("#checkoutForm").on("submit",function(event){event.preventDefault();clearErrors();if(!cart.length){$("#formMessage").text("Your cart is empty. Add an item before checkout.").fadeIn(150);return;}const name=$("#fullName").val(),email=$("#email").val(),phone=$("#phone").val(),errors=validateCheckout(name,email,phone);if(Object.keys(errors).length){if(errors.name)showError("fullName","nameError",errors.name);if(errors.email)showError("email","emailError",errors.email);if(errors.phone)showError("phone","phoneError",errors.phone);$("#formMessage").text("Please check the highlighted fields.").fadeIn(150);return;}const orderNumber="SMIU-"+Math.floor(1000+Math.random()*9000),total=calculateTotal(cart),safeName=$("<div>").text($.trim(name)).html();cart=[];renderCart();this.reset();bootstrap.Modal.getOrCreateInstance(document.getElementById("checkoutModal")).hide();bootstrap.Offcanvas.getOrCreateInstance(document.getElementById("cartPanel")).hide();$("#orderAlertText").text(`Thank you, ${$.trim(name)}! Order ${orderNumber} is confirmed. Total: ${formatPrice(total)}. Collect it from the counter.`);$("#orderAlert").remove();const notice=$(`<div class="position-fixed top-0 start-50 translate-middle-x mt-3 alert alert-success shadow" role="status" style="z-index:2000">✓ Thank you, ${safeName}! Order <strong>${orderNumber}</strong> confirmed · ${formatPrice(total)}. Collect it from the counter.</div>`);$("body").append(notice);setTimeout(()=>notice.fadeOut(300,()=>notice.remove()),6000);});
  // Footer category shortcuts also activate the matching filter.
  $("[data-footer-category]").on("click",function(){const category=$(this).data("footer-category");$(".filter-btn").removeClass("active");$(`.filter-btn[data-category="${category}"]`).addClass("active");activeCategory=category;searchText="";$("#searchInput").val("");renderMenu();});
  // Close the navigation drawer after a section is selected.
  $("#mainNav .nav-link").on("click",function(){const nav=document.getElementById("mainNav");if(nav.classList.contains("show"))bootstrap.Offcanvas.getOrCreateInstance(nav).hide();});
  $("#mapLink").attr({href:"https://www.google.com/maps/search/?api=1&query=SMIU+Karachi",target:"_blank",rel:"noopener noreferrer"});
});
