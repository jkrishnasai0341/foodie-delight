/* ============================================
FOODIE DELIGHT - COMPLETE MENU SCRIPT
============================================ */

// -----------------------------
// GLOBAL VARIABLES
// -----------------------------

let cart = [];
let cartCount = document.querySelector(".cart-count");
let cartModal = document.getElementById("cartModal");
let cartLink = document.getElementById("cartLink");
let closeCart = document.getElementById("closeCart");
let cartItemsContainer = document.getElementById("cartItems");
let cartTotal = document.getElementById("cartTotal");
let checkoutBtn = document.getElementById("checkoutBtn");
let menuContainer = document.getElementById("menuFoods");

// -----------------------------
// MENU ITEMS DATA
// -----------------------------

const menuItems = [

{
        id: 1,
        name: "Idly",
        price: 55,
        category: "Tiffins",
        image: "https://hungryforever.net/wp-content/uploads/2019/02/south-indian-idli.jpg",
        description: "Soft and fluffy steamed rice cakes served hot with sambar and coconut chutney."
    },
    {
        id: 2,
        name: "Plain Dosa",
        price: 60,
        category: "Tiffins",
        image: "https://www.awesomecuisine.com/wp-content/uploads/2009/06/Plain-Dosa.jpg",
        description: "Thin, crispy dosa made from fermented rice batter, served with sambar and chutney."
    },
    {
        id: 3,
        name: "Onion Dosa",
        price: 70,
        category: "Tiffins",
        image: "https://img.freepik.com/premium-photo/cone-shape-masala-dosa-is-south-indian-meal-served-with-sambhar-coconut-chutney-selective-focus_466689-22950.jpg?w=740",
        description: "Crispy dosa topped with finely chopped onions for extra flavor, served with sambar and chutney."
    },
    {
        id: 4,
        name: "Masala Dosa",
        price: 80,
        category: "Tiffins",
        image: "https://png.pngtree.com/png-vector/20250416/ourmid/pngtree-masala-dosa-with-chutneys-appealing-south-indian-breakfast-png-image_16032369.png",
        description: "Golden crispy dosa filled with spiced potato masala, served with sambar and chutney."
    },
    {
        id: 5,
        name: "Poori",
        price: 60,
        category: "Tiffins",
        image: "https://tse4.mm.bing.net/th/id/OIP.hl0gjE4cQKKBXm_6zUno3QHaGw?pid=Api&P=0&h=180",
        description: "Deep-fried puffed bread served with tasty potato curry."
    },
    {
        id: 6,
        name: "Mysore Bonda",
        price: 60,
        category: "Tiffins",
        image: "https://i.ytimg.com/vi/6uWWSo6FeA0/maxresdefault.jpg",
        description: "Soft inside and crispy outside fritters made with spiced batter, served with chutney."
    }, 
    {
        id: 7,
        name: "Vada ",
        price: 40,
        category: "Tiffins",
        image: "https://img.freepik.com/premium-photo/sambar-vada-medu-vada-popular-south-indian-food-served-with-green-red-coconut-chutney-moody-background-selective-focus_466689-59611.jpg?w=2000",
        description: "Crispy fried lentil doughnuts with a soft center, served with sambar and chutney."
    },
     {
        id: 8,
        name: "Tomato Soup",
        price: 100,
        category: "Soups",
        image: "https://thumbs.dreamstime.com/b/captivating-food-photography-background-showcases-steaming-bowl-hearty-tomato-soup-paired-beautiful-arrangement-322554973.jpg",
        description: "A rich and flavorful soup made with fresh tomatoes and aromatic spices."
    },
    {
        id: 10,
        name: "Sweet Corn Soup",
        price: 110,
        category: "Soups",
        image: "https://i0.wp.com/www.indianrecipeinfo.com/wp-content/uploads/2011/12/Sweet-Corn-Soup.jpg",
        description: "A creamy and delicious soup made with sweet corn and aromatic spices."
    },
    {
        id: 11,
        name: "Hot and Sour Veg Soup",
        price: 120,
        category: "Soups",
        image: "https://www.simmergrove.com/wp-content/uploads/2025/12/Veg_Hot_and_Sour_Soup_bfolgh.webp",
        description: "A tangy and spicy soup made with vegetables and aromatic spices."
    },
    {
        id: 12,
        name: "Manchow Veg Soup",
        price: 120,
        category: "Soups",
        image: "https://i0.wp.com/www.shanazrafiq.com/wp-content/uploads/2021/01/1-Chicken-Manchow-Soup-8.jpg?fit=1200%2C798&ssl=1",
        description: "A tangy and spicy soup made with vegetables and aromatic spices."
    },
    {
        id: 13,
        name: "Mushroom Soup",
        price: 140,
        category: "Soups",
        image: "https://images.deliveryhero.io/image/foodpanda/recipes/mushroom-soup-recipe-1.jpg",
        description: "A rich and flavorful soup made with mushrooms and aromatic spices."
    },
  
    {
        id: 14,
        name: "Chicken Soup",
        price: 160,
        category: "Soups",
        image: "https://www.tasteofhome.com/wp-content/uploads/2018/01/Chunky-Creamy-Chicken-Soup_EXPS_HSCBZ17_31864_D07_26_2b-3.jpg",
        description: "A rich and flavorful soup made with fresh tomatoes and aromatic spices."
    },
    {
        id: 15,
        name: "Chicken Noodle Soup",
        price: 170,
        category: "Soups",
        image: "https://thumbs.dreamstime.com/b/spicy-chicken-noodle-soup-bowl-realistic-food-illustration-349467975.jpg",
        description: "A rich and flavorful soup made with fresh tomatoes and aromatic spices."
    },
   {
        id: 16,
        name: "Chicken Pepper Soup",
        price: 180,
        category: "Soups",
        image: "https://i.ytimg.com/vi/4kmsDZpqTjo/maxresdefault.jpg",
        description: "A rich and flavorful soup made with fresh tomatoes and aromatic spices."
    },
    {
        id: 17,
        name: "Chicken Mulligatawny Soup",
        price: 200,
        category: "Soups",
        image: "https://www.tastingtable.com/img/gallery/hearty-chicken-mulligatawny-soup-recipe/intro-1696524390.jpg",
        description: "A rich and flavorful soup made with fresh tomatoes and aromatic spices."
    },
    {
        id: 18,
        name: "Chicken Cream Soup",
        price: 220,
        category: "Soups",
        image: "https://img.freepik.com/premium-photo/hyper-realistic-photographic-quality-chicken-cream-soup-generative-ai_920594-11353.jpg",
        description: "A rich and flavorful soup made with fresh tomatoes and aromatic spices."
    },
    {
        id: 19,
        name: "Mutton Bone Soup",
        price: 260,
        category: "Soups",
        image: "https://i.ytimg.com/vi/cLU81-0AwoM/maxresdefault.jpg",
        description: "A rich and flavorful soup made with fresh tomatoes and aromatic spices."
    },
    {
        id: 20,
        name: "Mutton Margaz Soup",
        price: 250,
        category: "Soups",
        image: "https://tse2.mm.bing.net/th/id/OIP.MyKyemvyPXfBICo0xieFkwHaEK?pid=Api&P=0&h=180",
        description: "A rich and flavorful soup made with mutton and aromatic spices."
    },
    {
        id: 21,
        name: "Veg Manchuria",
        price: 100,
        category: "Starters",
        image: "https://www.yummytummyaarthi.com/wp-content/uploads/2021/12/gobi-manchurian-1.jpeg",
        description: "Crispy vegetable balls tossed in spicy Indo-Chinese sauce."
    },
    {
        id: 22,
        name: "Panner Manchuria",
        price: 120,
        category: "Starters",
        image: "https://orders.popskitchen.in/storage/2024/09/image-167.png",
        description: "Fried paneer cubes cooked in tangy Manchurian sauce"
    },
    {
        id: 23,
        name: "Panner Majestic",
        price: 140,
        category: "Starters",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTthoWY40ho7JWCzE8YtkXowQ-uvvDoif6Fwg&s",
        description: "Juicy paneer pieces sautéed in creamy and mildly spicy sauce."
    },
    {
        id: 24,
        name: "Crispy Panner",
        price: 150,
        category: "Starters",
        image: "https://wfg32p.s3.amazonaws.com/media/dishes/paneer-crispy_7370-reg.jpg",
        description: "Deep-fried paneer coated with crunchy batter and tossed in light spices"
    },
    {
        id: 25,
        name: "Paneer 65",
        price: 150,
        category: "Starters",
        image: "https://sinfullyspicy.com/wp-content/uploads/2024/11/5-3.jpg",
        description: "Spicy, deep-fried paneer cubes with South Indian flavors."
    },
    {
        id: 26,
        name: "Chilly Mushroom",
        price: 150,
        category: "Starters",
        image: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_960,w_960//InstamartAssets/1/Chilli_Mushrooms.webp",
        description: "Mushrooms stir-fried with onions, capsicum, and spicy sauces."
    },
    {
        id: 27,
        name: "Crispy Mushroom",
        price: 160,
        category: "Starters",
        image: "https://i.ytimg.com/vi/lbxwsYjVgZE/maxresdefault.jpg",
        description: "Crunchy battered mushrooms served with seasoning and sauces."
    },
    {
        id: 28,
        name: "Chicken Pakodi",
        price: 180,
        category: "Starters",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQkO0O6cXd3rTI02CHbp3jbIaDAfuh5pBysA&s",
        description: "Crispy deep-fried chicken pieces coated in spicy batter."
    },
    {
        id: 29,
        name: "Chicken Wings",
        price: 190,
        category: "Starters",
        image: "https://recipesblob.oetker.com.my/assets/8aaf3e3f237f4009912cf8d0a23cd036/1272x764/extrah-skentucky-superhot-spicychickenwings.jpg",
        description: "Crispy fried chicken wings tossed in spicy sauce."
    },
   
    {
        id: 30,
        name: "Schezwan Chicken",
        price: 210,
        category: "Starters",
        image: "https://www.sharmispassions.com/wp-content/uploads/2023/06/SchezwanChicken3.jpg",
        description: "Spicy chicken stir-fried with vegetables in Schezwan sauce."
    },{
        id: 31,
        name: "Garlic Chicken",
        price: 220,
        category: "Starters",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRRp6Oue1eURuRZu6k7Jc0gvrcRQGr557aLQ&s",
        description: "Chicken pieces cooked in a rich garlic sauce with herbs."
    },{
        id: 32,
        name: "Honey Garlic Chicken",
        price: 220,
        category: "Starters",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSd8yKNe2c7wVMQ4Ivr96PotQCUbbtizmut0A&s",
        description: "Honey garlic chicken with a sweet and savory flavor."
    },
    
     {
        id: 33,
        name: "Chicken Majestic",
        price: 250,
        category: "Starters",
        image: "https://www.shanazrafiq.com/wp-content/uploads/2021/03/2-Chicken-Majestic-pic-2-2.jpg",
        description: "Tender chicken pieces cooked in creamy and mildly spicy sauce."
    },
    {
        id: 34,
        name: "Chicken Manchuria",
        price: 230,
        category: "Starters",
        image: "https://tse4.mm.bing.net/th/id/OIP.qqDAfPcNhOkzBQflTn-wxQHaEK?pid=Api&P=0&h=180",
        description: "Fried chicken pieces cooked in tangy Manchurian sauce"
    },
    {
        id: 35,
        name: "Chilly Chicken",
        price: 240,
        category: "Starters",
        image: "https://i.ytimg.com/vi/osbDOeToL4U/maxresdefault.jpg",
        description: "Spicy chicken stir-fried with onions, capsicum, and spicy sauces."
    },
     {
        id: 36,
        name: "Apollo Fish",
        price: 320,
        category: "Starters",
        image: "https://i.ytimg.com/vi/W9KhfqaYdqU/maxresdefault.jpg",
        description: "Spicy chicken stir-fried with onions, capsicum, and spicy sauces."
    },
    {
        id: 37,
        name: "Veg Biryani",
        price: 120,
        category: "Maincourse",
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2019/04/veg-biryani-recipe-680x510.jpg",
        description: "Traditional vegetarian meal with rice, sambar, curry, curd, pickle, and papad."
    },
  {
        id: 38,
        name: "Paneer Fried Rice",
        price: 130,
        category: "Maincourse",
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/paneer-fried-rice-recipe-768x576.jpg",
        description: "Traditional vegetarian meal with rice, sambar, curry, curd, pickle, and papad."
    },
    
      {
        id: 39,
        name: "Mushroom Fried Rice",
        price: 140,
        category: "Maincourse",
        image: "https://mwpolar.com/cdn/shop/articles/Murshroom_Fried_Rice-261802_750x.jpg?v=1720775337",
        description: "Traditional vegetarian meal with rice, sambar, curry, curd, pickle, and papad."
    },
      {
        id: 40,
        name: "Chicken Dum Biryani",
        price: 200,
        category: "Maincourse",
        image: "https://i1.wp.com/swatisani.net/kitchen/wp-content/uploads/2015/10/IMG_9526.jpg",
        description: "Traditional vegetarian meal with rice, sambar, curry, curd, pickle, and papad."
    },
      {
        id: 41,
        name: "Chicken Fry Piece Biryani",
        price: 230,
        category: "Maincourse",
        image: "https://wallpaperaccess.com/full/8734370.jpg",
        description: "Traditional vegetarian meal with rice, sambar, curry, curd, pickle, and papad."
    },
   
    {
        id: 42,
        name: "Chicken Biryani (Andhra Style)",
        price: 240,
        category: "Maincourse",
        image: "https://curlytales.com/wp-content/uploads/2022/08/Untitled-design-2022-08-02T160130.319.jpg",
        description: "Traditional vegetarian meal with rice, sambar, curry, curd, pickle, and papad."
    },
      {
        id: 43,
        name: "Chicken 65 Biryani",
        price: 220,
        category: "Maincourse",
        image: "https://cdn.shopify.com/s/files/1/1785/5627/t/60/assets/what_is_chicken_65_biryani-1692582705397_1000x.jpg?v=1692582706",
        description: "Traditional vegetarian meal with rice, sambar, curry, curd, pickle, and papad."
    },
      {
        id: 44,
        name: "Chicken fried Rice",
        price: 180,
        category: "Maincourse",
        image: "https://spiceeats.com/wp-content/uploads/2020/07/Chicken-Fried-Rice.jpg",
        description: "Traditional vegetarian meal with rice, sambar, curry, curd, pickle, and papad."
    },
      {
        id: 45,
        name: "Mutton Dum Biryani",
        price: 300,
        category: "Maincourse",
        image: "https://i.ytimg.com/vi/EY96cPFgmBY/maxresdefault.jpg",
        description: "Traditional vegetarian meal with rice, sambar, curry, curd, pickle, and papad."
    },
      {
        id: 46,
        name: "Mutton Fry Biryani",
        price: 340,
        category: "Maincourse",
        image: "https://vismaifood.com/storage/app/uploads/public/980/eb9/ed6/thumb__1200_0_0_0_auto.jpg",
        description: "Traditional vegetarian meal with rice, sambar, curry, curd, pickle, and papad."
    },
    {
        id: 47,
        name: "Veg Meals",
        price: 140,
        category: "lunch",
        image: "https://e7.pngegg.com/pngimages/643/1024/png-clipart-kochi-sadhya-puttu-vegetarian-cuisine-food-india-recipe-breakfast.png",
        description: "Traditional vegetarian meal with rice, sambar, curry, curd, pickle, and papad."
    },
    {
        id: 48,
        name: "Non-Veg Thali",
        price: 180,
        category: "lunch",
        image: "https://wallpapercave.com/wp/wp8329822.jpg",
        description: "Complete non-vegetarian meal with rice, chicken curry, dal, fry, curd, and accompaniments."
    },{
        id: 49,
        name: "Special Veg Meals",
        price: 150,
        category: "lunch",
        image: "https://i.ytimg.com/vi/UYGhkKyntKk/maxresdefault.jpg",
        description: "Deluxe vegetarian meal with extra curries, sweets, and rich flavors."
    },{
        id: 50,
        name: "Special Non-Veg Meals",
        price: 200,
        category: "lunch",
        image: "https://i.ytimg.com/vi/2u983B2wD1k/maxresdefault.jpg",
        description: "Premium non-veg meal featuring special chicken dishes and traditional sides."
    },{
        id: 51,
        name: "Mini Meals",
        price: 100,
        category: "lunch",
        image: "https://img.freepik.com/premium-photo/indian-mini-meal-parcel-platter-combo-thali-with-chole-masala-roti-dal-tarka-jeera-rice-salad_466689-87302.jpg?w=1380",
        description: "Light vegetarian meal with rice, sambar, curry, curd, and pickle."
    },{
        id: 52,
        name: "Deluxe Meals",
        price: 160,
        category: "lunch",
        image: "https://static.vecteezy.com/system/resources/previews/026/658/004/large_2x/luxury-food-service-main-course-served-at-a-restaurant-or-formal-dinner-event-in-classic-english-style-in-the-luxurious-hotel-or-country-estate-generative-ai-photo.jpg",
        description: "Full-course meal with multiple curries, rice, dessert, and special sides."
    },
    {
        id: 53,
        name: "Veg Pizza",
        price: 110,
        category: "pizza",
        image: "https://static.vecteezy.com/system/resources/previews/047/734/497/large_2x/enjoy-the-delicious-flavors-of-a-vegetarian-pizza-with-fresh-tomatoes-onions-and-green-peas-on-a-crispy-crust-from-a-nearby-pizzeria-add-basil-herbs-parsley-and-spices-for-an-extra-kick-photo.jpg",
        description: "Pizza topped with fresh vegetables and mozzarella cheese"
    },
    {
        id: 54,
        name: "Corn Cheese Pizza",
        price: 130,
        category: "pizza",
        image: "https://product-assets.faasos.io/production/product/image_1669628712219_Low_IFC_Corn_and_Cheese_Pizza.jpg",
        description: "Pizza topped with sweet corn and melted cheese"
    },
    {
        id: 55,
        name: "Panner Cheese Pizza",
        price: 150,
        category: "pizza",
        image: "https://img.freepik.com/premium-photo/tandoori-paneer-pizza-side-view_1170794-93971.jpg?w=2000",
        description: "Pizza topped with paneer and mozzarella cheese"
    },
    {
        id: 56,
        name: "Mixed Veg Pizza",
        price: 170,
        category: "pizza",
        image: "https://i0.wp.com/www.thursdaynightpizza.com/wp-content/uploads/2022/06/veggie-pizza-side-view-out-of-oven.png?resize=720%2C480&is-pending-load=1#038;ssl=1",
        description: "Pizza topped with mixed vegetables and mozzarella cheese"
    },
    {
        id: 57,
        name: "Chicken Pizza",
        price: 220,
        category: "pizza",
        image: "https://www.allrecipes.com/thmb/wSqQsq5SC-wy_7Ys7RkYJdDWwTo=/0x512/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/AR-24878-bbq-chicken-pizza-beauty-4x3-39cd80585ad04941914dca4bd82eae3d.jpg",
        description: "Pizza topped with chicken and mozzarella cheese"
    },
    {
        id: 58,
        name: "BBQ Chicken Pizza",
        price: 250,
        category: "pizza",
        image: "https://png.pngtree.com/thumb_back/fw800/background/20240602/pngtree-barbeque-chicken-pizza-image_15737195.jpg",
        description: "Pizza topped with BBQ chicken and mozzarella cheese"
    },
    {
        id: 59,
        name: "Chilly Chicken Pizza",
        price: 260,
        category: "pizza",
        image: "https://images.pexels.com/photos/5639547/pexels-photo-5639547.jpeg",
        description: "Pizza topped with spicy chilly chicken and mozzarella cheese"
    },
    {
        id: 60,
        name: "Mixed Non-Veg Pizza",
        price: 280,
        category: "pizza",
        image: "https://i.ytimg.com/vi/3jvpLbEGfwo/maxresdefault.jpg",
        description: "Pizza topped with mixed non-veg toppings and mozzarella cheese"
    },
    {
        id: 61,
        name: "Peri Peri Chicken Pizza",
        price: 290,
        category: "pizza",
        image: "https://img.freepik.com/premium-photo/peri-peri-chicken-pizza-hd_960396-563727.jpg",
        description: "Pizza topped with peri peri chicken and mozzarella cheese"
    },
 {
        id:   62,
        name: "Pepperoni Pizza",
        price: 300,
        category: "pizza",
        image: "https://tse4.mm.bing.net/th/id/OIP.SACK7e5o9Wps0FBH9fRSIAHaE8?pid=Api&P=0&h=180",
        description: "Pizza topped with pepperoni slices and mozzarella cheese"
    },
    {
        id: 63,
        name: "Argherita Pizza",
        price: 350,
        category: "pizza",
        image: "https://tse4.mm.bing.net/th/id/OIP.7aXX80KwaAiwZhxtVgRDjwHaE7?pid=Api&P=0&h=180",
        description: "Classic pizza topped with fresh tomatoes, basil, and mozzarella cheese"
    },
    {
        id: 64,
        name: "Veg Whopper burger",
        price: 90,
        category: "burger",
        image: "https://www.greenqueen.com.hk/wp-content/uploads/2021/06/Burger-King-Singapore-The-Vegetarian-Butcher-Plant-Based-Whopper.jpg",
        description: "Flame-grilled vegetarian patty topped with fresh lettuce, ripe tomato,  creamy mayo."
    },
    
    {
        id: 65,
        name: "Cheese burger",
        price: 100,
        category: "burger",
        image: "https://images2.alphacoders.com/108/1085778.jpg",
        description: "Juicy grilled patty with melted cheese, pickles, ketchup, and mustard for a classic taste."
    },
    

    {
        id: 66,
        name: "Bacon King Burger",
        price: 110,
        category: "burger",
        image: "https://tse1.mm.bing.net/th/id/OIP.K6llJ5ndK0_5MvuSvP2JZgHaFj?pid=Api&P=0&h=180",
        description: "Rich and filling burger loaded with flame-grilled patties, crispy bacon, melted cheese, and creamy sauces"
    },
    {
        id: 67,
        name: "Double Whopper Burger",
        price: 120,
        category: "burger",
        image: "https://cms.easycopycat.recipes/wp-content/uploads/2025/04/burger-king-whopper-homemade-768x1182.png",
        description: "Two flame-grilled patties stacked with fresh vegetables and classic Whopper sauces for extra satisfaction."
    },
    {
        id:  68,
        name: "Chicken Royale Burger",
        price: 130,
        category: "burger",
        image: "https://s3.amazonaws.com/ODNUploads/5534e34d5fa27bk_chicken_royale_with_cheese_1440x640.jpg",
        description: "Crispy chicken filet topped with fresh lettuce, ripe tomato, and creamy mayo in a soft bun."
    },
    {
        id: 69,
        name: "Spicy Chicken Burger",
        price: 140,
        category: "burger",
        image: "https://img.freepik.com/premium-photo/hot-spicy-chicken-burger_811553-2069.jpg?w=2000",
        description: "Crispy chicken patty infused with bold spices, topped with lettuce and spicy sauce"
    },
    {
        id: 70,
        name: "Paneer King Burger",
        price: 200,
        category: "burger",
        image: "https://img.freepik.com/premium-photo/delicious-paneer-burger-generated-by-ai_957803-2342.jpg?w=2000",
        description: "Crispy paneer patty seasoned with Indian spices, layered with fresh veggies and creamy sauce."
    },
    {
        id:    71,
        name: "BBQ Bacon Burger",
        price: 250,
        category: "burger",
        image: "http://potatorolls.com/wp-content/uploads/Maple-Bacon-Burger3-960x640.jpg",
        description: "Smoky BBQ-flavored patty topped with crispy bacon, cheese, and tangy barbecue sauce."
    },
    {
        id: 72,
        name: "Fish Burger",
        price: 340,
        category: "burger",
        image: "https://getfish.com.au/cdn/shop/articles/Step_3_-_Pink_Ling_77a5d33b-e963-4aad-9cb3-8bdfb61bccdf.png?v=1736044539&width=1100",
        description: "Crispy battered fish fillet with fresh lettuce, tartar sauce, and a slice of cheese."
    },
    {
        id: 73,
        name: "Mushroom Swiss Burger",
        price: 220,
        category: "burger",
        image: "https://insanelygoodrecipes.com/wp-content/uploads/2024/08/Mushroom-Swiss-Burger-Featured.jpg",
        description: "Savory beef patty topped with sautéed mushrooms and melted Swiss cheese."
    },
    {
        id: 74,
        name: "Chicken Nuggets Burger",
        price: 260,
        category: "burger",
        image: "https://code-arcade.github.io/food-order-web/img/category/burger.jpg",
        description: "Crispy chicken nuggets stacked in a bun with fresh veggies and creamy sauce."
    },
    {
        id: 75,
        name: "Club Sandwich",
        price: 100,
        category: "sandwich",
        image: "https://code-arcade.github.io/food-order-web/img/food/s1.jpg",
        description: "Triple-decker sandwich with turkey, bacon, and vegetables"
    },
    {
        id: 76,
        name: "Veggie Sandwich",
        price: 220,
        category: "sandwich",
        image: "https://code-arcade.github.io/food-order-web/img/category/sandwich.jpg",
        description: "Fresh vegetables with hummus and sprouts"
    },
    {
        id: 77,
        name: "French Fries",
        price: 60,
        category: "Frys",
        image: "https://tse1.mm.bing.net/th/id/OIP.aQITUkV2TQ3HmD20FQQZ6AHaEK?pid=Api&P=0&h=180",
        description: "Fresh vegetables with hummus and sprouts"
    },
    {
        id: 78,
        name: "Pasta",
        price: 90,
        category: "Frys",
        image: "https://theclevermeal.com/wp-content/uploads/2020/11/quick-pasta-recipes-15.jpg",
        description: "Fresh vegetables and white cream souase"
    },
    {
        id: 79,
        name: "Hot Dogs",
        price: 70,
        category: "sandwich",
        image: "https://www.latinasquecomen.com/wp-content/uploads/2024/04/Mexican-Hot-Dog-Recipe-from-Los-Angeles-post-1.jpg",
        description: "Fresh vegetables with hummus and sprouts"
    }


];

// --------------------------------
// DISPLAY MENU ITEMS
// --------------------------------

function displayMenu(items){

menuContainer.innerHTML="";

items.forEach((item,index)=>{

let foodCard = document.createElement("div");
foodCard.classList.add("food-card");

foodCard.innerHTML = `
<img src="${item.image}" alt="${item.name}">
<h3>${item.name}</h3>
<p class="price">₹${item.price}</p>

<div class="order-section">

<button class="order-btn">Order Now</button>

<div class="qty-box" style="display:none;">
<button class="minus">-</button>
<span class="qty">1</span>
<button class="plus">+</button>
</div>

</div>
`;

let orderBtn = foodCard.querySelector(".order-btn");
let qtyBox = foodCard.querySelector(".qty-box");
let plusBtn = foodCard.querySelector(".plus");
let minusBtn = foodCard.querySelector(".minus");
let qtySpan = foodCard.querySelector(".qty");

orderBtn.addEventListener("click", () => {

orderBtn.style.display = "none";
qtyBox.style.display = "flex";

addToCart(item);

});

plusBtn.addEventListener("click", () => {

let qty = parseInt(qtySpan.textContent);
qty++;
qtySpan.textContent = qty;

addToCart(item);

});

minusBtn.addEventListener("click", () => {

let qty = parseInt(qtySpan.textContent);

if(qty > 1){

qty--;
qtySpan.textContent = qty;

let existingItem = cart.find(c => c.name === item.name);
if(existingItem){
existingItem.quantity -= 1;
}

}else{

qtyBox.style.display = "none";
orderBtn.style.display = "block";

removeItem(cart.findIndex(c => c.name === item.name));

}

updateCart();

});

console.log("Item price sent:", item.price);

menuContainer.appendChild(foodCard);

});

}

// --------------------------------
// ORDER BUTTON FUNCTION
// --------------------------------

function ordernow(item){

let order= {
item: item.name,
quantity: 1,
price: item.price
};

console.log("New Order Received:",order);


addToCart(item);

}

// --------------------------------
// ADD TO CART
// --------------------------------

function addToCart(item){

let existingItem = cart.find(c => c.name === item.name);

if(existingItem){

existingItem.quantity += 1;

}else{

cart.push({
name:item.name,
price:item.price,
quantity:1
});

}

updateCart();

}



// --------------------------------
// UPDATE CART
// --------------------------------

function updateCart(){

let count = 0;
let total = 0;

cartItemsContainer.innerHTML="";

cart.forEach((item,index)=>{

count += item.quantity;
total += item.price * item.quantity;

let div = document.createElement("div");

div.classList.add("cart-item");

div.innerHTML = `
<p>${item.name} x ${item.quantity}</p>
<p>₹${item.price * item.quantity}</p>
<button onclick="removeItem(${index})">Remove</button>
`;

cartItemsContainer.appendChild(div);

});

cartCount.textContent = count;
cartTotal.textContent = total;

}




// --------------------------------
// REMOVE ITEM
// --------------------------------

function removeItem(index){

cart.splice(index,1);

updateCart();

}

// --------------------------------
// OPEN CART
// --------------------------------

cartLink.addEventListener("click", () => {
    cartModal.style.display = "flex";
});
// --------------------------------
// CLOSE CART
// --------------------------------

closeCart.addEventListener("click", () => {
    cartModal.style.display = "none";
});

// --------------------------------
// CHECKOUT + SAVE ORDER + GENERATE BILL
// --------------------------------
checkoutBtn.addEventListener("click", () => {

let customerName = localStorage.getItem("customerName");
let mobile = localStorage.getItem("mobile");

// if name empty set Guest
if(customerName === ""){
customerName = "sai";
}

// check cart empty
if(cart.length === 0){
alert("Cart is empty!");
return;
}

// -------------------------------
// SAVE EACH ITEM TO DATABASE
// -------------------------------
cart.forEach(item => {

fetch("http://localhost:3000/order",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
name: customerName,
mobile: mobile,
item: item.name,
quantity: item.quantity,
price: item.price
})
})
.then(res => res.json())
.then(data => {
console.log("Order saved:", data);
})
.catch(err => {
console.log("Database error:", err);
});

});

// -------------------------------
// GENERATE BILL PDF
// -------------------------------
fetch("http://localhost:3000/generate-bill",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
name: customerName,
cart: cart
})
})
.then(res=>res.blob())
.then(blob=>{

// DOWNLOAD PDF
const url = window.URL.createObjectURL(blob);
const a = document.createElement("a");

a.href = url;
a.download = "Foodie_Bill.pdf";
a.click();

// SUCCESS MESSAGE
alert("Order placed successfully!");

// CLEAR CART
cart = [];
updateCart();

// RESET MENU QUANTITY
displayMenu(menuItems);
// CLOSE CART MODAL
document.getElementById("cartModal").style.display = "none";

})
.catch(err=>{
console.log(err);
alert("Error generating bill");
});

});
// --------------------------------
// FILTER MENU
// --------------------------------

let filterBtns = document.querySelectorAll(".filter-btn");

filterBtns.forEach(btn=>{

btn.addEventListener("click",()=>{

document.querySelector(".filter-btn.active").classList.remove("active");

btn.classList.add("active");

let category = btn.dataset.category;

if(category==="all"){

displayMenu(menuItems);

}else{

let filtered = menuItems.filter(item=>item.category===category);

displayMenu(filtered);

}

});

});

// --------------------------------
// INITIAL LOAD
// --------------------------------

document.addEventListener("DOMContentLoaded",()=>{

displayMenu(menuItems);

});

