// Product Data Structure for Agriculture Store
const products = [
    // Wheat Products
    {
        id: 1,
        name: "Premium Wheat",
        category: "wheat",
        price: 45,
        unit: "kg",
        image: "https://picsum.photos/seed/wheat1/300/200",
        description: "High-quality wheat grains perfect for making flour",
        specifications: {
            "Protein Content": "12-14%",
            "Moisture": "12% max",
            "Purity": "99% min",
            "Origin": "Punjab Region"
        },
        stock: 500
    },
    {
        id: 2,
        name: "Organic Whole Wheat",
        category: "wheat",
        price: 65,
        unit: "kg",
        image: "https://picsum.photos/seed/wheat2/300/200",
        description: "Certified organic wheat grains without pesticides",
        specifications: {
            "Certification": "USDA Organic",
            "Protein": "13% min",
            "Gluten": "High",
            "Usage": "Flour making"
        },
        stock: 200
    },
    {
        id: 3,
        name: "Durum Wheat",
        category: "wheat",
        price: 55,
        unit: "kg",
        image: "https://picsum.photos/seed/wheat3/300/200",
        description: "Hard wheat ideal for pasta and semolina",
        specifications: {
            "Type": "Hard Wheat",
            "Protein": "14% min",
            "Color": "Amber",
            "Best For": "Pasta making"
        },
        stock: 350
    },
    {
        id: 4,
        name: "Winter Wheat",
        category: "wheat",
        price: 48,
        unit: "kg",
        image: "https://picsum.photos/seed/wheat4/300/200",
        description: "Premium winter wheat with excellent baking properties",
        specifications: {
            "Season": "Winter Crop",
            "Yield": "High",
            "Quality": "Grade A",
            "Storage": "12 months"
        },
        stock: 400
    },
    {
        id: 5,
        name: "Red Wheat",
        category: "wheat",
        price: 52,
        unit: "kg",
        image: "https://picsum.photos/seed/wheat5/300/200",
        description: "Red wheat variety with rich flavor profile",
        specifications: {
            "Variety": "Red Hard",
            "Protein": "13.5%",
            "Fiber": "12% min",
            "Taste": "Nutty"
        },
        stock: 300
    },
    {
        id: 6,
        name: "White Wheat",
        category: "wheat",
        price: 50,
        unit: "kg",
        image: "https://picsum.photos/seed/wheat6/300/200",
        description: "Soft white wheat perfect for pastries and cakes",
        specifications: {
            "Type": "Soft White",
            "Protein": "10% min",
            "Texture": "Soft",
            "Best For": "Baking"
        },
        stock: 250
    },
    {
        id: 7,
        name: "Emmer Wheat",
        category: "wheat",
        price: 85,
        unit: "kg",
        image: "https://picsum.photos/seed/wheat7/300/200",
        description: "Ancient grain emmer wheat with high nutritional value",
        specifications: {
            "Type": "Ancient Grain",
            "Protein": "15% min",
            "Fiber": "High",
            "Nutrients": "Rich in minerals"
        },
        stock: 150
    },
    {
        id: 8,
        name: "Spelt Wheat",
        category: "wheat",
        price: 75,
        unit: "kg",
        image: "https://picsum.photos/seed/wheat8/300/200",
        description: "Nutritious spelt wheat easy to digest",
        specifications: {
            "Type": "Spelt",
            "Protein": "14% min",
            "Gluten": "Lower than wheat",
            "Digestibility": "High"
        },
        stock: 180
    },

    // Rice Products
    {
        id: 9,
        name: "Basmati Rice Premium",
        category: "rice",
        price: 120,
        unit: "kg",
        image: "https://picsum.photos/seed/rice1/300/200",
        description: "Extra long grain basmati rice with aromatic fragrance",
        specifications: {
            "Grain Length": "7.2mm min",
            "Aroma": "Strong",
            "Age": "2 years aged",
            "Origin": "Himalayan Foothills"
        },
        stock: 400
    },
    {
        id: 10,
        name: "Sona Masoori Rice",
        category: "rice",
        price: 65,
        unit: "kg",
        image: "https://picsum.photos/seed/rice2/300/200",
        description: "Medium grain rice perfect for daily cooking",
        specifications: {
            "Type": "Medium Grain",
            "Cooking": "Non-sticky",
            "Taste": "Mild sweet",
            "Region": "South India"
        },
        stock: 600
    },
    {
        id: 11,
        name: "Ponni Rice",
        category: "rice",
        price: 70,
        unit: "kg",
        image: "https://picsum.photos/seed/rice3/300/200",
        description: "South Indian ponni rice with excellent cooking quality",
        specifications: {
            "Type": "Medium Grain",
            "Texture": "Soft",
            "Aroma": "Mild",
            "Best For": "Daily meals"
        },
        stock: 350
    },
    {
        id: 12,
        name: "Jasmine Rice",
        category: "rice",
        price: 95,
        unit: "kg",
        image: "https://picsum.photos/seed/rice4/300/200",
        description: "Thai jasmine rice with floral aroma",
        specifications: {
            "Origin": "Thailand",
            "Aroma": "Floral",
            "Grain": "Long slender",
            "Texture": "Soft sticky"
        },
        stock: 200
    },
    {
        id: 13,
        name: "Brown Rice Organic",
        category: "rice",
        price: 85,
        unit: "kg",
        image: "https://picsum.photos/seed/rice5/300/200",
        description: "Nutritious brown rice with bran intact",
        specifications: {
            "Type": "Whole Grain",
            "Fiber": "High",
            "Nutrients": "B vitamins rich",
            "Glycemic": "Low index"
        },
        stock: 250
    },
    {
        id: 14,
        name: "Wild Rice",
        category: "rice",
        price: 180,
        unit: "kg",
        image: "https://picsum.photos/seed/rice6/300/200",
        description: "Premium wild rice with nutty flavor",
        specifications: {
            "Type": "Aquatic grass",
            "Protein": "High",
            "Fiber": "Very high",
            "Flavor": "Nutty earthy"
        },
        stock: 100
    },
    {
        id: 15,
        name: "Black Rice",
        category: "rice",
        price: 150,
        unit: "kg",
        image: "https://picsum.photos/seed/rice7/300/200",
        description: "Forbidden black rice rich in antioxidants",
        specifications: {
            "Color": "Deep black",
            "Antioxidants": "High",
            "Protein": "8% min",
            "Texture": "Chewy"
        },
        stock: 120
    },
    {
        id: 16,
        name: "Red Rice",
        category: "rice",
        price: 110,
        unit: "kg",
        image: "https://picsum.photos/seed/rice8/300/200",
        description: "Himalayan red rice with earthy flavor",
        specifications: {
            "Color": "Red bran",
            "Nutrients": "Iron rich",
            "Fiber": "High",
            "Origin": "Himalayas"
        },
        stock: 180
    },

    // Dals & Pulses
    {
        id: 17,
        name: "Toor Dal Premium",
        category: "dals",
        price: 95,
        unit: "kg",
        image: "https://picsum.photos/seed/toor1/300/200",
        description: "Premium quality toor dal for sambar and dal",
        specifications: {
            "Type": "Split pigeon peas",
            "Cooking": "Fast cooking",
            "Taste": "Mild sweet",
            "Protein": "22% min"
        },
        stock: 450
    },
    {
        id: 18,
        name: "Moong Dal",
        category: "dals",
        price: 85,
        unit: "kg",
        image: "https://picsum.photos/seed/moong1/300/200",
        description: "Yellow moong dal easy to digest",
        specifications: {
            "Type": "Split mung beans",
            "Digestibility": "High",
            "Protein": "24% min",
            "Usage": "Dal, khichdi"
        },
        stock: 500
    },
    {
        id: 19,
        name: "Masoor Dal",
        category: "dals",
        price: 75,
        unit: "kg",
        image: "https://picsum.photos/seed/masoor1/300/200",
        description: "Red masoor dal quick cooking variety",
        specifications: {
            "Type": "Red lentils",
            "Cooking": "Very fast",
            "Protein": "25% min",
            "Texture": "Soft"
        },
        stock: 400
    },
    {
        id: 20,
        name: "Urad Dal",
        category: "dals",
        price: 105,
        unit: "kg",
        image: "https://picsum.photos/seed/urad1/300/200",
        description: "Black urad dal for idli and dosa batter",
        specifications: {
            "Type": "Black gram",
            "Usage": "Idli, dosa, vada",
            "Protein": "25% min",
            "Texture": "Creamy"
        },
        stock: 350
    },
    {
        id: 21,
        name: "Chana Dal",
        category: "dals",
        price: 70,
        unit: "kg",
        image: "https://picsum.photos/seed/chana1/300/200",
        description: "Split chickpeas for various curries",
        specifications: {
            "Type": "Split chickpeas",
            "Protein": "20% min",
            "Fiber": "High",
            "Taste": "Nutty"
        },
        stock: 550
    },
    {
        id: 22,
        name: "Rajma Red",
        category: "dals",
        price: 90,
        unit: "kg",
        image: "https://picsum.photos/seed/rajma1/300/200",
        description: "Red kidney beans perfect for rajma curry",
        specifications: {
            "Type": "Kidney beans",
            "Protein": "23% min",
            "Fiber": "Very high",
            "Color": "Deep red"
        },
        stock: 300
    },
    {
        id: 23,
        name: "Kabuli Chana",
        category: "dals",
        price: 80,
        unit: "kg",
        image: "https://picsum.photos/seed/kabuli1/300/200",
        description: "Large chickpeas for chole and hummus",
        specifications: {
            "Type": "Garbanzo beans",
            "Size": "Large",
            "Protein": "19% min",
            "Usage": "Chole, hummus"
        },
        stock: 400
    },
    {
        id: 24,
        name: "Lobia White",
        category: "dals",
        price: 75,
        unit: "kg",
        image: "https://picsum.photos/seed/lobia1/300/200",
        description: "White cowpeas nutritious and tasty",
        specifications: {
            "Type": "Cowpeas",
            "Protein": "24% min",
            "Fiber": "High",
            "Cooking": "Medium time"
        },
        stock: 320
    },

    // Grains
    {
        id: 25,
        name: "Bajra Pearl Millet",
        category: "grains",
        price: 55,
        unit: "kg",
        image: "https://picsum.photos/seed/bajra1/300/200",
        description: "Nutritious pearl millet for rotis and porridge",
        specifications: {
            "Type": "Pearl millet",
            "Protein": "8% min",
            "Iron": "Rich source",
            "Usage": "Roti, porridge"
        },
        stock: 600
    },
    {
        id: 26,
        name: "Jowar Sorghum",
        category: "grains",
        price: 60,
        unit: "kg",
        image: "https://picsum.photos/seed/jowar1/300/200",
        description: "White sorghum gluten-free grain",
        specifications: {
            "Type": "Sorghum",
            "Gluten": "Free",
            "Protein": "10% min",
            "Usage": "Roti, bhakri"
        },
        stock: 450
    },
    {
        id: 27,
        name: "Ragi Finger Millet",
        category: "grains",
        price: 70,
        unit: "kg",
        image: "https://picsum.photos/seed/ragi1/300/200",
        description: "Calcium-rich finger millet for health",
        specifications: {
            "Type": "Finger millet",
            "Calcium": "Very high",
            "Protein": "7% min",
            "Usage": "Porridge, malt"
        },
        stock: 350
    },
    {
        id: 28,
        name: "Maize Corn",
        category: "grains",
        price: 45,
        unit: "kg",
        image: "https://picsum.photos/seed/maize1/300/200",
        description: "Yellow corn grains for various uses",
        specifications: {
            "Type": "Yellow corn",
            "Protein": "9% min",
            "Fiber": "High",
            "Usage": "Flour, animal feed"
        },
        stock: 800
    },
    {
        id: 29,
        name: "Barley",
        category: "grains",
        price: 65,
        unit: "kg",
        image: "https://picsum.photos/seed/barley1/300/200",
        description: "Hulled barley for soups and health drinks",
        specifications: {
            "Type": "Hulled barley",
            "Fiber": "Very high",
            "Protein": "12% min",
            "Usage": "Soups, health drinks"
        },
        stock: 300
    },
    {
        id: 30,
        name: "Oats Whole",
        category: "grains",
        price: 85,
        unit: "kg",
        image: "https://picsum.photos/seed/oats1/300/200",
        description: "Whole grain rolled oats for breakfast",
        specifications: {
            "Type": "Rolled oats",
            "Fiber": "Beta-glucan rich",
            "Protein": "13% min",
            "Usage": "Porridge, breakfast"
        },
        stock: 250
    },
    {
        id: 31,
        name: "Quinoa",
        category: "grains",
        price: 220,
        unit: "kg",
        image: "https://picsum.photos/seed/quinoa1/300/200",
        description: "Complete protein quinoa superfood",
        specifications: {
            "Type": "Super grain",
            "Protein": "Complete",
            "Amino Acids": "All 9 essential",
            "Usage": "Salads, main dish"
        },
        stock: 150
    },
    {
        id: 32,
        name: "Buckwheat",
        category: "grains",
        price: 95,
        unit: "kg",
        image: "https://picsum.photos/seed/buckwheat1/300/200",
        description: "Gluten-free buckwheat for pancakes",
        specifications: {
            "Type": "Pseudo-cereal",
            "Gluten": "Free",
            "Protein": "13% min",
            "Usage": "Pancakes, porridge"
        },
        stock: 200
    },

    // Seeds
    {
        id: 33,
        name: "Mustard Seeds",
        category: "seeds",
        price: 125,
        unit: "kg",
        image: "https://picsum.photos/seed/mustard1/300/200",
        description: "High-quality mustard seeds for oil extraction",
        specifications: {
            "Type": "Yellow mustard",
            "Oil Content": "38% min",
            "Purity": "98% min",
            "Usage": "Oil, spices"
        },
        stock: 400
    },
    {
        id: 34,
        name: "Sesame Seeds White",
        category: "seeds",
        price: 145,
        unit: "kg",
        image: "https://picsum.photos/seed/sesame1/300/200",
        description: "Premium white sesame seeds for oil and cooking",
        specifications: {
            "Type": "White sesame",
            "Oil Content": "45% min",
            "Purity": "99% min",
            "Usage": "Oil, garnish"
        },
        stock: 250
    },
    {
        id: 35,
        name: "Sunflower Seeds",
        category: "seeds",
        price: 95,
        unit: "kg",
        image: "https://picsum.photos/seed/sunflower1/300/200",
        description: "Nutritious sunflower seeds for snacks and oil",
        specifications: {
            "Type": "Oilseed variety",
            "Oil Content": "40% min",
            "Protein": "20% min",
            "Usage": "Oil, snacks"
        },
        stock: 350
    },
    {
        id: 36,
        name: "Groundnut Peanuts",
        category: "seeds",
        price: 85,
        unit: "kg",
        image: "https://picsum.photos/seed/groundnut1/300/200",
        description: "Premium groundnuts for oil and direct consumption",
        specifications: {
            "Type": "Virginia variety",
            "Oil Content": "45% min",
            "Protein": "25% min",
            "Usage": "Oil, snacks"
        },
        stock: 500
    },
    {
        id: 37,
        name: "Cumin Seeds",
        category: "seeds",
        price: 185,
        unit: "kg",
        image: "https://picsum.photos/seed/cumin1/300/200",
        description: "Aromatic cumin seeds for cooking spices",
        specifications: {
            "Type": "Cuminum cyminum",
            "Aroma": "Strong",
            "Essential Oil": "2.5% min",
            "Usage": "Spice, medicine"
        },
        stock: 200
    },
    {
        id: 38,
        name: "Fenugreek Seeds",
        category: "seeds",
        price: 95,
        unit: "kg",
        image: "https://picsum.photos/seed/fenugreek1/300/200",
        description: "Bitter fenugreek seeds for medicinal use",
        specifications: {
            "Type": "Methi seeds",
            "Bitterness": "Moderate",
            "Protein": "23% min",
            "Usage": "Spice, medicine"
        },
        stock: 180
    },
    {
        id: 39,
        name: "Coriander Seeds",
        category: "seeds",
        price: 75,
        unit: "kg",
        image: "https://picsum.photos/seed/coriander1/300/200",
        description: "Citrus-flavored coriander seeds for cooking",
        specifications: {
            "Type": "Coriandrum sativum",
            "Flavor": "Citrusy",
            "Essential Oil": "0.5% min",
            "Usage": "Spice, curry"
        },
        stock: 300
    },
    {
        id: 40,
        name: "Cardamom Seeds",
        category: "seeds",
        price: 850,
        unit: "kg",
        image: "https://picsum.photos/seed/cardamom1/300/200",
        description: "Premium green cardamom for flavor and aroma",
        specifications: {
            "Type": "Green cardamom",
            "Aroma": "Intense",
            "Essential Oil": "7% min",
            "Usage": "Spice, tea"
        },
        stock: 80
    },

    // Fertilizers
    {
        id: 41,
        name: "Urea 46% N",
        category: "fertilizers",
        price: 12,
        unit: "kg",
        image: "https://picsum.photos/seed/urea1/300/200",
        description: "Nitrogen fertilizer 46% nitrogen content",
        specifications: {
            "N Content": "46% min",
            "Form": "Granular",
            "Application": "Top dressing",
            "Crop": "All crops"
        },
        stock: 2000
    },
    {
        id: 42,
        name: "DAP 18-46-0",
        category: "fertilizers",
        price: 28,
        unit: "kg",
        image: "https://picsum.photos/seed/dap1/300/200",
        description: "Di-ammonium phosphate 18-46-0 NPK",
        specifications: {
            "NPK": "18-46-0",
            "Form": "Granular",
            "Application": "Basal dose",
            "Crop": "Cereals, fruits"
        },
        stock: 1500
    },
    {
        id: 43,
        name: "MOP 60% K",
        category: "fertilizers",
        price: 18,
        unit: "kg",
        image: "https://picsum.photos/seed/mop1/300/200",
        description: "Muriate of potash 60% potassium",
        specifications: {
            "K Content": "60% min",
            "Form": "Granular",
            "Application": "Basal & top",
            "Crop": "All crops"
        },
        stock: 1200
    },
    {
        id: 44,
        name: "SSP 16% P",
        category: "fertilizers",
        price: 15,
        unit: "kg",
        image: "https://picsum.photos/seed/ssp1/300/200",
        description: "Single super phosphate 16% phosphorus",
        specifications: {
            "P Content": "16% min",
            "Form": "Powder",
            "Calcium": "20% min",
            "Sulfur": "12% min"
        },
        stock: 1000
    },
    {
        id: 45,
        name: "NPK 20-20-20",
        category: "fertilizers",
        price: 35,
        unit: "kg",
        image: "https://picsum.photos/seed/npk1/300/200",
        description: "Balanced NPK fertilizer 20-20-20",
        specifications: {
            "NPK": "20-20-20",
            "Form": "Water soluble",
            "Application": "Foliar & drip",
            "Crop": "Horticulture"
        },
        stock: 800
    },
    {
        id: 46,
        name: "Gypsum 17% S",
        category: "fertilizers",
        price: 8,
        unit: "kg",
        image: "https://picsum.photos/seed/gypsum1/300/200",
        description: "Agricultural gypsum 17% sulfur",
        specifications: {
            "S Content": "17% min",
            "Calcium": "22% min",
            "Form": "Powder",
            "Usage": "Soil amendment"
        },
        stock: 1800
    },
    {
        id: 47,
        name: "Zinc Sulphate 21%",
        category: "fertilizers",
        price: 45,
        unit: "kg",
        image: "https://picsum.photos/seed/zinc1/300/200",
        description: "Zinc sulfate 21% zinc micronutrient",
        specifications: {
            "Zn Content": "21% min",
            "Form": "Crystalline",
            "Application": "Soil & foliar",
            "Deficiency": "Zinc correction"
        },
        stock: 500
    },
    {
        id: 48,
        name: "Borax 10.5% B",
        category: "fertilizers",
        price: 38,
        unit: "kg",
        image: "https://picsum.photos/seed/borax1/300/200",
        description: "Borax 10.5% boron micronutrient",
        specifications: {
            "B Content": "10.5% min",
            "Form": "Powder",
            "Application": "Soil application",
            "Usage": "Boron deficiency"
        },
        stock: 400
    },
    {
        id: 49,
        name: "Organic Compost",
        category: "fertilizers",
        price: 6,
        unit: "kg",
        image: "https://picsum.photos/seed/compost1/300/200",
        description: "Vermicompost organic fertilizer",
        specifications: {
            "Type": "Vermicompost",
            "Organic Matter": "40% min",
            "NPK": "1.5-0.5-1.0",
            "Usage": "Soil health"
        },
        stock: 3000
    },
    {
        id: 50,
        name: "Bio-Fertilizer",
        category: "fertilizers",
        price: 25,
        unit: "liter",
        image: "https://picsum.photos/seed/bio1/300/200",
        description: "Azospirillum bio-fertilizer for nitrogen fixation",
        specifications: {
            "Type": "Bio-fertilizer",
            "Bacteria": "Azospirillum",
            "CFU": "10^8 per ml",
            "Usage": "Seed treatment"
        },
        stock: 200
    },
    {
        id: 51,
        name: "Neem Cake",
        category: "fertilizers",
        price: 10,
        unit: "kg",
        image: "https://picsum.photos/seed/neem1/300/200",
        description: "Neem cake organic fertilizer and pest repellent",
        specifications: {
            "Type": "Organic",
            "NPK": "4-1-2",
            "Azadirachtin": "0.2% min",
            "Usage": "Soil amendment"
        },
        stock: 1500
    },
    {
        id: 52,
        name: "Farmyard Manure",
        category: "fertilizers",
        price: 4,
        unit: "kg",
        image: "https://picsum.photos/seed/fym1/300/200",
        description: "Well-decomposed farmyard manure",
        specifications: {
            "Type": "Organic",
            "Moisture": "30% max",
            "Organic C": "15% min",
            "Usage": "Soil fertility"
        },
        stock: 5000
    }
];

// Export products for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = products;
}