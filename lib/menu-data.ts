export type MenuCategory = {
  name: string;
  items: string[];
};

export type MenuChapter = {
  image: string;
  eyebrow: string;
  groups: MenuCategory[][]; // groups revealed in sequence as user scrolls
};

export const menuChapters: MenuChapter[] = [
  {
    image: "/images/food1.png",
    eyebrow: "Chapter One",
    groups: [
      [
        { name: "Soups", items: ["Lemon Coriander Soup", "Cream of Mushroom Soup", "Hot & Sour Soup", "Sweet Corn Soup", "Manchow Soup", "Tom Yum Soup", "Thai Coconut Soup"] },
        { name: "Salads", items: ["Thai Papaya Salad", "Caesar Salad", "Greek Salad", "Burrata Salad", "Watermelon Feta Salad", "Quinoa Salad"] },
        { name: "Chaat", items: ["Dahi Puri", "Sev Puri", "Bhel Puri", "Pani Puri", "Ragda Pattice", "Samosa Chaat"] },
      ],
      [
        { name: "Small Plates & Starters", items: ["Paneer Tikka", "Malai Paneer Tikka", "Hara Bhara Kebab", "Tandoori Mushroom", "Honey Chilli Potato", "Cheese Garlic Bread", "Crispy Lotus Stem"] },
        { name: "Dim Sums", items: ["Vegetable Dim Sum", "Corn & Cheese Dim Sum", "Spinach Dim Sum", "Mushroom Dim Sum", "Edamame Dim Sum"] },
      ],
    ],
  },
  {
    image: "/images/food2.png",
    eyebrow: "Chapter Two",
    groups: [
      [
        { name: "Sushi", items: ["Avocado Roll", "California Veg Roll", "Tempura Roll", "Cucumber Roll", "Crunchy Veg Roll"] },
        { name: "Mexican Delights", items: ["Classic Nachos", "Loaded Nachos", "Veg Quesadilla", "Veg Tacos", "Enchiladas", "Burrito Bowl"] },
        { name: "Pizza", items: ["Margherita", "Farm Fresh", "Veggie Supreme", "Paneer Tikka Pizza", "Four Cheese Pizza"] },
      ],
      [
        { name: "Pide", items: ["Cheese Pide", "Spinach Pide", "Mushroom Pide", "Paneer Pide"] },
        { name: "Oriental Starters", items: ["Crispy Vegetables", "Chilli Paneer", "Chilli Mushroom", "Veg Manchurian", "Dragon Vegetables", "Kung Pao Vegetables"] },
      ],
    ],
  },
  {
    image: "/images/food3.png",
    eyebrow: "Chapter Three",
    groups: [
      [
        { name: "Noodles", items: ["Hakka Noodles", "Schezwan Noodles", "Burnt Garlic Noodles", "Singapore Noodles", "Udon Noodles"] },
        { name: "Rice", items: ["Veg Fried Rice", "Schezwan Fried Rice", "Thai Fried Rice", "Jasmine Rice"] },
        { name: "Oriental Mains", items: ["Veg Manchurian Gravy", "Chilli Paneer Gravy", "Thai Green Curry", "Thai Red Curry", "Basil Vegetables"] },
      ],
      [
        { name: "Indian Main Course", items: ["Paneer Butter Masala", "Kadhai Paneer", "Shahi Paneer", "Palak Paneer", "Malai Kofta", "Veg Kolhapuri", "Dum Aloo Kashmiri"] },
        { name: "Indian Breads", items: ["Butter Naan", "Garlic Naan", "Cheese Naan", "Laccha Paratha", "Tandoori Roti", "Kulcha"] },
        { name: "Desserts", items: ["Gulab Jamun", "Sizzling Brownie", "Chocolate Lava Cake", "Cheesecake", "Kulfi", "Rasmalai"] },
      ],
    ],
  },
];

// Note: "Dal" category intentionally omitted per project brief.
