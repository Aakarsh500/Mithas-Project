// Scholarships data — imports from the scholarships2.js module
import DATA from "./scholarships2.js";

// Freeze to signal immutability — prevents accidental mutations
export const SCHOLARSHIPS = Object.freeze(DATA);

export const CATEGORIES = ["All", "General", "SC", "ST", "OBC", "Differently-abled", "Minority", "Women", "Defence", "Science", "Orphan/Martyrs", "SC/ST"];
export const STATES = ["All India", "Delhi", "Uttar Pradesh", "Maharashtra", "Karnataka", "Tamil Nadu", "West Bengal", "Rajasthan", "Bihar", "Gujarat", "Madhya Pradesh", "Kerala", "Andhra Pradesh", "Telangana", "Punjab", "Haryana", "North East India (8 states)", "J&K and Ladakh (domicile)"];
export const COURSES = ["Any", "UG", "Engineering", "Medical", "Science", "Arts", "Commerce", "Law", "Management"];
