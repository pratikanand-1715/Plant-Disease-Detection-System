export const diseaseDatabase = {
  // --- Apple ---
  'Apple___Apple_scab': {
    status: 'warning',
    description: "A fungal disease that causes dark, scabby lesions on leaves and fruit.",
    remedies: [
      "Rake and destroy fallen leaves to reduce overwintering spores.",
      "Apply a copper-based fungicide preventatively in early spring.",
      "Prune trees to improve air circulation and sunlight penetration."
    ]
  },
  'Apple___Black_rot': {
    status: 'danger',
    description: "A fungal infection causing frogeye leaf spots, fruit rot, and branch cankers.",
    remedies: [
      "Prune out dead or diseased wood during the dormant season.",
      "Remove infected mummified fruit from the tree and ground.",
      "Apply captan or sulfur-based fungicides during early blooming."
    ]
  },
  'Apple___Cedar_apple_rust': {
    status: 'warning',
    description: "A fungal disease requiring both apple and cedar trees to complete its life cycle, causing bright orange spots.",
    remedies: [
      "Remove nearby eastern red cedar trees if possible.",
      "Apply preventative fungicide sprays in early spring.",
      "Plant rust-resistant apple varieties in the future."
    ]
  },
  'Apple___healthy': {
    status: 'healthy',
    description: "Your apple tree appears healthy with no visible signs of disease.",
    remedies: [
      "Continue regular watering and fertilization schedules.",
      "Maintain good soil drainage.",
      "Monitor periodically for early signs of pests."
    ]
  },

  // --- Blueberry ---
  'Blueberry___healthy': {
    status: 'healthy',
    description: "Your blueberry plant appears healthy.",
    remedies: [
      "Maintain acidic soil pH (4.5 to 5.5).",
      "Ensure consistent moisture without waterlogging the roots.",
      "Apply acidic mulch like pine needles."
    ]
  },

  // --- Cherry ---
  'Cherry_(including_sour)___Powdery_mildew': {
    status: 'warning',
    description: "A fungal disease that leaves a white, powdery fungal growth on leaves and shoots.",
    remedies: [
      "Apply sulfur or potassium bicarbonate sprays at first sign of disease.",
      "Ensure proper spacing between plants for airflow.",
      "Avoid overhead watering to keep foliage dry."
    ]
  },
  'Cherry_(including_sour)___healthy': {
    status: 'healthy',
    description: "Your cherry tree appears healthy.",
    remedies: [
      "Keep up with annual dormant pruning.",
      "Apply balanced fertilizers in early spring.",
      "Watch for common pests like aphids during warming months."
    ]
  },

  // --- Corn ---
  'Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot': {
    status: 'danger',
    description: "A fungal disease causing rectangular, pale brown to gray lesions that restrict photosynthesis.",
    remedies: [
      "Use crop rotation with non-host crops like soybeans.",
      "Till crop residue deep into the soil after harvest.",
      "Apply foliar fungicides during the tasseling stage."
    ]
  },
  'Corn_(maize)___Common_rust_': {
    status: 'warning',
    description: "A fungal infection characterized by brick-red to brown pustules on both upper and lower leaf surfaces.",
    remedies: [
      "Plant rust-resistant corn hybrids.",
      "Apply preventative fungicides early if weather is cool and moist.",
      "Ensure adequate potassium and phosphorus levels in soil."
    ]
  },
  'Corn_(maize)___Northern_Leaf_Blight': {
    status: 'warning',
    description: "A fungal disease causing large, cigar-shaped grayish-green to tan lesions.",
    remedies: [
      "Implement a one to two year crop rotation schedule.",
      "Plow under infected crop debris.",
      "Use resistant hybrids for future planting."
    ]
  },
  'Corn_(maize)___healthy': {
    status: 'healthy',
    description: "Your corn crop appears completely healthy.",
    remedies: [
      "Maintain consistent soil moisture, especially during silking.",
      "Monitor nitrogen levels to ensure steady growth.",
      "Keep the field clear of competitive weeds."
    ]
  },

  // --- Grape ---
  'Grape___Black_rot': {
    status: 'danger',
    description: "A highly destructive fungal disease causing circular brown lesions on leaves and shriveling fruit.",
    remedies: [
      "Remove all mummified grapes from the vines and ground.",
      "Ensure excellent canopy management for airflow.",
      "Apply fungicides like myclobutanil or mancozeb before blooming."
    ]
  },
  'Grape___Esca_(Black_Measles)': {
    status: 'danger',
    description: "A complex wood disease causing tiger-stripe patterns on leaves and spotting on berries.",
    remedies: [
      "Remove and burn infected vines immediately.",
      "Avoid pruning during wet weather to stop spore infiltration.",
      "Sterilize pruning tools between cuts."
    ]
  },
  'Grape___Leaf_blight_(Isariopsis_Leaf_Spot)': {
    status: 'warning',
    description: "A fungal disease causing irregular reddish-brown spots with dark borders on the foliage.",
    remedies: [
      "Apply Bordeaux mixture or copper-based sprays.",
      "Rake and destroy all fallen leaves during dormancy.",
      "Improve drainage around the vine roots."
    ]
  },
  'Grape___healthy': {
    status: 'healthy',
    description: "Your grapevines appear to be in excellent health.",
    remedies: [
      "Continue regular canopy management and pruning.",
      "Maintain appropriate soil nutrition.",
      "Monitor closely during periods of high humidity."
    ]
  },

  // --- Orange ---
  'Orange___Haunglongbing_(Citrus_greening)': {
    status: 'danger',
    description: "A fatal bacterial disease spread by the Asian citrus psyllid causing mottled leaves and bitter fruit.",
    remedies: [
      "There is no cure. Infected trees must be removed and destroyed.",
      "Control psyllid populations using recommended insecticides.",
      "Purchase only certified disease-free trees for replanting."
    ]
  },

  // --- Peach ---
  'Peach___Bacterial_spot': {
    status: 'warning',
    description: "A bacterial disease causing angular purple-red lesions that eventually drop out, leaving shot-holes.",
    remedies: [
      "Apply copper bactericides during the dormant season.",
      "Maintain tree vigor through proper watering and nitrogen levels.",
      "Select resistant varieties for new plantings."
    ]
  },
  'Peach___healthy': {
    status: 'healthy',
    description: "Your peach tree is showing healthy foliage.",
    remedies: [
      "Keep up with seasonal pruning to allow light into the canopy.",
      "Thin out excess fruit early in the season.",
      "Apply standard preventative dormant sprays in winter."
    ]
  },

  // --- Pepper ---
  'Pepper,_bell___Bacterial_spot': {
    status: 'danger',
    description: "A bacterial infection causing water-soaked spots on leaves that turn brown and lead to defoliation.",
    remedies: [
      "Apply copper sprays mixed with mancozeb.",
      "Avoid overhead watering and working in fields when wet.",
      "Ensure seeds are certified disease-free."
    ]
  },
  'Pepper,_bell___healthy': {
    status: 'healthy',
    description: "Your pepper plant is perfectly healthy.",
    remedies: [
      "Maintain even soil moisture to prevent blossom end rot.",
      "Provide support stakes as the plant grows heavier.",
      "Fertilize regularly once fruit sets."
    ]
  },

  // --- Potato ---
  'Potato___Early_blight': {
    status: 'warning',
    description: "A fungal disease causing dark lesions with concentric rings, similar to a target board.",
    remedies: [
      "Use crop rotation and do not plant nightshades in the same spot.",
      "Apply fungicides like chlorothalonil when symptoms appear.",
      "Ensure tubers are fully mature before harvesting."
    ]
  },
  'Potato___Late_blight': {
    status: 'danger',
    description: "The historical disease behind the Irish Potato Famine causing rapid, destructive rotting.",
    remedies: [
      "Destroy infected plants immediately. Do not compost.",
      "Apply preventative copper fungicides during wet, cool weather.",
      "Hill up soil around the base to protect tubers from spores."
    ]
  },
  'Potato___healthy': {
    status: 'healthy',
    description: "Your potato plant leaves look healthy.",
    remedies: [
      "Continue regular hilling to keep developing tubers covered.",
      "Water deeply but infrequently.",
      "Watch for Colorado potato beetles."
    ]
  },

  // --- Raspberry ---
  'Raspberry___healthy': {
    status: 'healthy',
    description: "Your raspberry plant is healthy.",
    remedies: [
      "Prune out old fruiting canes immediately after harvest.",
      "Keep the base clear of weeds to prevent moisture buildup.",
      "Ensure trellises are secure for the growing season."
    ]
  },

  // --- Soybean ---
  'Soybean___healthy': {
    status: 'healthy',
    description: "Your soybean crop looks healthy.",
    remedies: [
      "Ensure proper nodulation on roots for nitrogen fixation.",
      "Scout regularly for common pests like aphids.",
      "Maintain good weed control."
    ]
  },

  // --- Squash ---
  'Squash___Powdery_mildew': {
    status: 'warning',
    description: "A very common fungal disease appearing as white, dusty spots on the upper surfaces of leaves.",
    remedies: [
      "Spray with neem oil or potassium bicarbonate.",
      "Water at the base of the plant to keep leaves dry.",
      "Plant in full sun with plenty of space between vines."
    ]
  },

  // --- Strawberry ---
  'Strawberry___Leaf_scorch': {
    status: 'warning',
    description: "A fungal disease causing irregular purple to brown blotches on the upper leaf surface.",
    remedies: [
      "Remove and burn heavily infected leaves.",
      "Avoid overhead irrigation.",
      "Renew your strawberry patch every three to four years."
    ]
  },
  'Strawberry___healthy': {
    status: 'healthy',
    description: "Your strawberry plant is healthy.",
    remedies: [
      "Keep the plants well-mulched with straw.",
      "Provide regular, even watering.",
      "Protect from birds and slugs as fruit ripens."
    ]
  },

  // --- Tomato ---
  'Tomato___Bacterial_spot': {
    status: 'danger',
    description: "A bacterial disease causing small, dark, water-soaked spots on leaves and fruit scabbing.",
    remedies: [
      "Apply copper bactericide sprays.",
      "Avoid handling plants when they are wet.",
      "Practice a three-year crop rotation away from tomatoes and peppers."
    ]
  },
  'Tomato___Early_blight': {
    status: 'warning',
    description: "A fungal infection characterized by brown spots with concentric target-like rings on lower leaves.",
    remedies: [
      "Prune the lowest leaves to prevent soil splashing onto foliage.",
      "Apply organic copper fungicides or chlorothalonil.",
      "Mulch heavily around the base of the plant."
    ]
  },
  'Tomato___Late_blight': {
    status: 'danger',
    description: "A highly destructive disease causing large, dark brown blotches on leaves and greasy spots on stems.",
    remedies: [
      "Pull and bag infected plants immediately.",
      "Apply preventative copper sprays before periods of heavy rain.",
      "Do not save seeds from infected fruit."
    ]
  },
  'Tomato___Leaf_Mold': {
    status: 'warning',
    description: "A fungal disease common in high-humidity environments, causing pale green spots that turn yellow.",
    remedies: [
      "Increase ventilation and airflow around the plants.",
      "Prune out heavily infected leaves.",
      "Use drip irrigation instead of overhead watering."
    ]
  },
  'Tomato___Septoria_leaf_spot': {
    status: 'warning',
    description: "A destructive fungal disease causing numerous small, circular spots with dark borders and gray centers.",
    remedies: [
      "Remove diseased leaves immediately.",
      "Apply fungicide sprays regularly throughout the season.",
      "Ensure crop rotation is practiced yearly."
    ]
  },
  'Tomato___Spider_mites Two-spotted_spider_mite': {
    status: 'warning',
    description: "Tiny arachnids that suck sap from leaves, causing a stippled, yellowed appearance and fine webbing.",
    remedies: [
      "Spray the undersides of leaves forcefully with water.",
      "Apply neem oil or insecticidal soap.",
      "Introduce beneficial predatory mites to the garden."
    ]
  },
  'Tomato___Target_Spot': {
    status: 'danger',
    description: "A fungal disease causing dark brown lesions with concentric rings on leaves and pitting on fruit.",
    remedies: [
      "Improve air circulation through aggressive pruning.",
      "Apply targeted fungicides formulated for target spot.",
      "Destroy all crop debris at the end of the season."
    ]
  },
  'Tomato___Tomato_Yellow_Leaf_Curl_Virus': {
    status: 'danger',
    description: "A severe viral disease transmitted by whiteflies, causing stunted growth and severely curled, yellowing leaves.",
    remedies: [
      "There is no cure. Remove and destroy infected plants immediately.",
      "Control whitefly populations using sticky traps and insecticidal soap.",
      "Use reflective mulches to deter whiteflies."
    ]
  },
  'Tomato___Tomato_mosaic_virus': {
    status: 'danger',
    description: "A highly contagious virus causing mottled, fern-like leaves and reduced fruit yield.",
    remedies: [
      "Destroy infected plants entirely.",
      "Disinfect all garden tools and wash hands thoroughly with soap.",
      "Avoid smoking near plants, as tobacco can carry mosaic viruses."
    ]
  },
  'Tomato___healthy': {
    status: 'healthy',
    description: "Your tomato plant looks perfectly healthy.",
    remedies: [
      "Ensure consistent deep watering to prevent cracking.",
      "Pinch off suckers to direct energy into fruit production.",
      "Feed with a phosphorus and potassium-heavy fertilizer."
    ]
  },

  // --- Fallback ---
  'default': {
    status: 'warning',
    description: "Condition recognized, but specific remedy data is currently unavailable.",
    remedies: [
      "Isolate the plant from healthy crops if possible.",
      "Ensure proper watering and avoid wetting the foliage.",
      "Consult a local agricultural extension for specialized advice."
    ]
  }
};