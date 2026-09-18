var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express8 = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_cors = __toESM(require("cors"), 1);
var import_vite = require("vite");

// server/src/routes/index.ts
var import_express7 = require("express");

// server/src/routes/authRoutes.ts
var import_express = require("express");

// server/src/services/AuthService.ts
var import_jsonwebtoken = __toESM(require("jsonwebtoken"), 1);
var import_bcryptjs2 = __toESM(require("bcryptjs"), 1);

// server/src/data/seedData.ts
var import_bcryptjs = __toESM(require("bcryptjs"), 1);
var defaultPasswordHash = import_bcryptjs.default.hashSync("Password123!", 10);
var SEED_USERS = [
  {
    id: "user_admin_1",
    name: "Suman Shrestha",
    email: "admin@econepal.gov.np",
    passwordHash: defaultPasswordHash,
    phone: "+977-9841234567",
    role: "ADMIN",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    wardNumber: 3,
    municipality: "Kathmandu Metropolitan City",
    rewardPoints: 500,
    createdAt: "2026-01-10T08:00:00.000Z",
    updatedAt: "2026-01-10T08:00:00.000Z"
  },
  {
    id: "user_collector_1",
    name: "Bikash Tamang",
    email: "collector.bikash@econepal.org",
    passwordHash: defaultPasswordHash,
    phone: "+977-9851098765",
    role: "COLLECTOR",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    wardNumber: 3,
    municipality: "Kathmandu Metropolitan City",
    rewardPoints: 120,
    createdAt: "2026-01-15T09:30:00.000Z",
    updatedAt: "2026-01-15T09:30:00.000Z"
  },
  {
    id: "user_collector_2",
    name: "Ram Chandra Poudel",
    email: "collector.ram@econepal.org",
    passwordHash: defaultPasswordHash,
    phone: "+977-9861234890",
    role: "COLLECTOR",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    wardNumber: 1,
    municipality: "Kathmandu Metropolitan City",
    rewardPoints: 80,
    createdAt: "2026-02-01T10:00:00.000Z",
    updatedAt: "2026-02-01T10:00:00.000Z"
  },
  {
    id: "user_citizen_1",
    name: "Aarav Sharma",
    email: "aarav.sharma@gmail.com",
    passwordHash: defaultPasswordHash,
    phone: "+977-9812345678",
    role: "CITIZEN",
    avatarUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
    wardNumber: 3,
    municipality: "Kathmandu Metropolitan City",
    rewardPoints: 125,
    createdAt: "2026-02-10T11:20:00.000Z",
    updatedAt: "2026-02-10T11:20:00.000Z"
  },
  {
    id: "user_citizen_2",
    name: "Pooja Karki",
    email: "pooja.karki@gmail.com",
    passwordHash: defaultPasswordHash,
    phone: "+977-9823456789",
    role: "CITIZEN",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    wardNumber: 4,
    municipality: "Lalitpur Metropolitan City",
    rewardPoints: 45,
    createdAt: "2026-02-12T14:15:00.000Z",
    updatedAt: "2026-02-12T14:15:00.000Z"
  }
];
var SEED_COLLECTORS = [
  {
    id: "collector_prof_1",
    userId: "user_collector_1",
    name: "Bikash Tamang",
    email: "collector.bikash@econepal.org",
    phone: "+977-9851098765",
    vehicleNumber: "BA 2 PA 4521",
    vehicleType: "Waste Compactor Truck",
    assignedZone: "Lazimpat - Baluwatar Sector",
    wardNumber: 3,
    status: "AVAILABLE",
    currentLocation: {
      latitude: 27.7215,
      longitude: 85.3218
    },
    completedPickupsCount: 84,
    rating: 4.8,
    createdAt: "2026-01-15T09:30:00.000Z"
  },
  {
    id: "collector_prof_2",
    userId: "user_collector_2",
    name: "Ram Chandra Poudel",
    email: "collector.ram@econepal.org",
    phone: "+977-9861234890",
    vehicleNumber: "BA 1 JA 9812",
    vehicleType: "Electric Waste Tipper",
    assignedZone: "Naxal - Durbarmarg Sector",
    wardNumber: 1,
    status: "ON_DUTY",
    currentLocation: {
      latitude: 27.7125,
      longitude: 85.328
    },
    completedPickupsCount: 62,
    rating: 4.9,
    createdAt: "2026-02-01T10:00:00.000Z"
  }
];
var SEED_CATEGORIES = [
  {
    id: "cat_1",
    name: "Plastic",
    description: "Single-use bottles, polyethylene bags, packaging wraps and containers.",
    recyclable: true,
    baseRewardPoints: 15,
    iconName: "Package"
  },
  {
    id: "cat_2",
    name: "Organic",
    description: "Kitchen wet waste, vegetable scraps, garden trimmings, compostable items.",
    recyclable: true,
    baseRewardPoints: 10,
    iconName: "Apple"
  },
  {
    id: "cat_3",
    name: "Paper",
    description: "Cardboard boxes, newspapers, packaging cartons and stationery waste.",
    recyclable: true,
    baseRewardPoints: 12,
    iconName: "FileText"
  },
  {
    id: "cat_4",
    name: "Glass",
    description: "Glass bottles, broken jars, window panes requiring safe collection.",
    recyclable: true,
    baseRewardPoints: 20,
    iconName: "Wine"
  },
  {
    id: "cat_5",
    name: "Metal",
    description: "Tin cans, scrap aluminum, discarded wiring and iron materials.",
    recyclable: true,
    baseRewardPoints: 25,
    iconName: "Wrench"
  },
  {
    id: "cat_6",
    name: "Mixed Waste",
    description: "Unsorted public roadside waste piles requiring municipal cleanup.",
    recyclable: false,
    baseRewardPoints: 10,
    iconName: "Trash2"
  },
  {
    id: "cat_7",
    name: "Construction Waste",
    description: "Brick debris, cement bags, rubble blocking pedestrian access.",
    recyclable: false,
    baseRewardPoints: 15,
    iconName: "HardHat"
  },
  {
    id: "cat_8",
    name: "Electronic Waste",
    description: "Dead batteries, circuit boards, discarded appliance wiring.",
    recyclable: true,
    baseRewardPoints: 30,
    iconName: "Cpu"
  },
  {
    id: "cat_9",
    name: "Other",
    description: "Special or unclassified municipal waste types.",
    recyclable: false,
    baseRewardPoints: 10,
    iconName: "HelpCircle"
  }
];
var SEED_REPORTS = [
  {
    id: "rep_1",
    reportCode: "ECO-KTM-2026-001",
    citizenId: "user_citizen_1",
    citizenName: "Aarav Sharma",
    citizenEmail: "aarav.sharma@gmail.com",
    citizenPhone: "+977-9812345678",
    wasteCategory: "Plastic",
    description: "Illegal plastic dumping site accumulated behind the public school compound near Lazimpat road.",
    imageUrl: "https://images.unsplash.com/photo-1605600659908-0ef719419d41?w=800&auto=format&fit=crop&q=80",
    urgency: "HIGH",
    location: {
      latitude: 27.7214,
      longitude: 85.3216,
      address: "Near Nil Saraswati Temple, Lazimpat Ward 3",
      wardNumber: 3,
      municipality: "Kathmandu Metropolitan City",
      landmark: "Behind Saraswati School Gate"
    },
    status: "SUBMITTED",
    statusHistory: [
      {
        id: "hist_1_1",
        status: "SUBMITTED",
        changedByUserId: "user_citizen_1",
        changedByName: "Aarav Sharma",
        changedByRole: "CITIZEN",
        timestamp: "2026-09-18T01:30:00.000Z",
        note: "Citizen submitted report with GPS location and photo."
      }
    ],
    createdAt: "2026-09-18T01:30:00.000Z",
    updatedAt: "2026-09-18T01:30:00.000Z"
  },
  {
    id: "rep_2",
    reportCode: "ECO-KTM-2026-002",
    citizenId: "user_citizen_1",
    citizenName: "Aarav Sharma",
    citizenEmail: "aarav.sharma@gmail.com",
    citizenPhone: "+977-9812345678",
    wasteCategory: "Mixed Waste",
    description: "Overflowing municipal garbage container on the footpath causing health hazard and foul odor.",
    imageUrl: "https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=800&auto=format&fit=crop&q=80",
    urgency: "CRITICAL",
    location: {
      latitude: 27.7158,
      longitude: 85.325,
      address: "Nagpokhari East Lane, Naxal Ward 1",
      wardNumber: 1,
      municipality: "Kathmandu Metropolitan City",
      landmark: "Opposite to Nagpokhari Garden"
    },
    status: "ASSIGNED",
    assignedCollectorId: "collector_prof_2",
    assignedCollectorName: "Ram Chandra Poudel",
    assignedCollectorPhone: "+977-9861234890",
    verificationNotes: "Verified by Municipal Waste Control Center. High priority dispatch needed.",
    statusHistory: [
      {
        id: "hist_2_1",
        status: "SUBMITTED",
        changedByUserId: "user_citizen_1",
        changedByName: "Aarav Sharma",
        changedByRole: "CITIZEN",
        timestamp: "2026-09-17T09:15:00.000Z",
        note: "Submitted with GPS coordinates"
      },
      {
        id: "hist_2_2",
        status: "VERIFIED",
        changedByUserId: "user_admin_1",
        changedByName: "Suman Shrestha",
        changedByRole: "ADMIN",
        timestamp: "2026-09-17T10:00:00.000Z",
        note: "Photo inspected and verified genuine roadside overflow."
      },
      {
        id: "hist_2_3",
        status: "ASSIGNED",
        changedByUserId: "user_admin_1",
        changedByName: "Suman Shrestha",
        changedByRole: "ADMIN",
        timestamp: "2026-09-17T10:30:00.000Z",
        note: "Assigned to Ram Chandra Poudel (Electric Waste Tipper BA 1 JA 9812)"
      }
    ],
    createdAt: "2026-09-17T09:15:00.000Z",
    updatedAt: "2026-09-17T10:30:00.000Z"
  },
  {
    id: "rep_3",
    reportCode: "ECO-LAL-2026-003",
    citizenId: "user_citizen_2",
    citizenName: "Pooja Karki",
    citizenEmail: "pooja.karki@gmail.com",
    citizenPhone: "+977-9823456789",
    wasteCategory: "Organic",
    description: "Market vegetable waste left uncollected beside vegetable market stalls in Pulchowk.",
    imageUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&auto=format&fit=crop&q=80",
    urgency: "MEDIUM",
    location: {
      latitude: 27.6782,
      longitude: 85.3168,
      address: "Pulchowk Main Road, Ward 4",
      wardNumber: 4,
      municipality: "Lalitpur Metropolitan City",
      landmark: "Near Engineering Campus Gate"
    },
    status: "VERIFIED_COMPLETED",
    assignedCollectorId: "collector_prof_1",
    assignedCollectorName: "Bikash Tamang",
    assignedCollectorPhone: "+977-9851098765",
    verificationNotes: "Organic collection verified and forwarded to composting plant.",
    collectionProof: {
      proofImageUrl: "https://images.unsplash.com/photo-1582408921715-18e7806365c1?w=800&auto=format&fit=crop&q=80",
      remarks: "Full area swept, organic waste segregated and delivered to Lalitpur Bio-methanation facility.",
      collectedWeightKg: 185,
      collectedAt: "2026-09-16T15:45:00.000Z"
    },
    rewardEarned: 25,
    statusHistory: [
      {
        id: "hist_3_1",
        status: "SUBMITTED",
        changedByUserId: "user_citizen_2",
        changedByName: "Pooja Karki",
        changedByRole: "CITIZEN",
        timestamp: "2026-09-16T08:00:00.000Z"
      },
      {
        id: "hist_3_2",
        status: "VERIFIED",
        changedByUserId: "user_admin_1",
        changedByName: "Suman Shrestha",
        changedByRole: "ADMIN",
        timestamp: "2026-09-16T09:00:00.000Z"
      },
      {
        id: "hist_3_3",
        status: "ASSIGNED",
        changedByUserId: "user_admin_1",
        changedByName: "Suman Shrestha",
        changedByRole: "ADMIN",
        timestamp: "2026-09-16T09:30:00.000Z",
        note: "Assigned to Bikash Tamang"
      },
      {
        id: "hist_3_4",
        status: "COLLECTOR_EN_ROUTE",
        changedByUserId: "user_collector_1",
        changedByName: "Bikash Tamang",
        changedByRole: "COLLECTOR",
        timestamp: "2026-09-16T14:00:00.000Z"
      },
      {
        id: "hist_3_5",
        status: "COLLECTED",
        changedByUserId: "user_collector_1",
        changedByName: "Bikash Tamang",
        changedByRole: "COLLECTOR",
        timestamp: "2026-09-16T15:45:00.000Z",
        note: "185 kg organic waste loaded and site disinfected."
      },
      {
        id: "hist_3_6",
        status: "VERIFIED_COMPLETED",
        changedByUserId: "user_admin_1",
        changedByName: "Suman Shrestha",
        changedByRole: "ADMIN",
        timestamp: "2026-09-16T16:00:00.000Z",
        note: "Municipal supervisor confirmed clean site. Citizen awarded 25 reward points."
      }
    ],
    createdAt: "2026-09-16T08:00:00.000Z",
    updatedAt: "2026-09-16T16:00:00.000Z"
  },
  {
    id: "rep_4",
    reportCode: "ECO-KTM-2026-004",
    citizenId: "user_citizen_1",
    citizenName: "Aarav Sharma",
    citizenEmail: "aarav.sharma@gmail.com",
    citizenPhone: "+977-9812345678",
    wasteCategory: "Electronic Waste",
    description: "Broken computer monitors and transformer components dumped near Bishnumati riverbank.",
    imageUrl: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=800&auto=format&fit=crop&q=80",
    urgency: "HIGH",
    location: {
      latitude: 27.718,
      longitude: 85.305,
      address: "Bishnumati Link Road, Ward 16",
      wardNumber: 16,
      municipality: "Kathmandu Metropolitan City",
      landmark: "Near Balaju Bypass Bridge"
    },
    status: "VERIFIED",
    verificationNotes: "Hazardous e-waste. Requires specialized recycling handler.",
    statusHistory: [
      {
        id: "hist_4_1",
        status: "SUBMITTED",
        changedByUserId: "user_citizen_1",
        changedByName: "Aarav Sharma",
        changedByRole: "CITIZEN",
        timestamp: "2026-09-18T00:10:00.000Z"
      },
      {
        id: "hist_4_2",
        status: "VERIFIED",
        changedByUserId: "user_admin_1",
        changedByName: "Suman Shrestha",
        changedByRole: "ADMIN",
        timestamp: "2026-09-18T01:00:00.000Z",
        note: "Verified hazardous e-waste deposit."
      }
    ],
    createdAt: "2026-09-18T00:10:00.000Z",
    updatedAt: "2026-09-18T01:00:00.000Z"
  }
];
var SEED_REWARDS = [
  {
    id: "rew_1",
    userId: "user_citizen_1",
    reportId: "rep_3",
    points: 25,
    type: "EARNED",
    title: "Clean Neighborhood Report Verified",
    description: "Points earned for verified waste report in Pulchowk Ward 4",
    timestamp: "2026-09-16T16:00:00.000Z"
  },
  {
    id: "rew_2",
    userId: "user_citizen_1",
    points: 100,
    type: "BONUS",
    title: "Civic Environmental Pioneer Bonus",
    description: "Awarded for active civic participation in Kathmandu Valley clean campaign",
    timestamp: "2026-09-10T12:00:00.000Z"
  }
];
var SEED_NOTIFICATIONS = [
  {
    id: "notif_1",
    userId: "user_citizen_1",
    title: "Report Verified & Scheduled",
    message: "Your report ECO-KTM-2026-002 has been verified by the municipal authority and assigned to a collector.",
    type: "SUCCESS",
    reportId: "rep_2",
    read: false,
    createdAt: "2026-09-17T10:30:00.000Z"
  },
  {
    id: "notif_2",
    userId: "user_collector_2",
    title: "New Collection Task Assigned",
    message: "Task ECO-KTM-2026-002 in Nagpokhari East Lane, Naxal has been assigned to your route.",
    type: "ALERT",
    reportId: "rep_2",
    read: false,
    createdAt: "2026-09-17T10:30:00.000Z"
  },
  {
    id: "notif_3",
    userId: "user_citizen_1",
    title: "Reward Points Credited",
    message: "Congratulations! You earned 25 Eco Points for your verified report ECO-LAL-2026-003.",
    type: "SUCCESS",
    reportId: "rep_3",
    read: true,
    createdAt: "2026-09-16T16:00:00.000Z"
  }
];

// server/src/repositories/UserRepository.ts
var UserRepository = class {
  constructor() {
    this.users = /* @__PURE__ */ new Map();
    SEED_USERS.forEach((u) => {
      this.users.set(u.id, { ...u });
    });
  }
  async findById(id) {
    const user = this.users.get(id);
    return user ? { ...user } : null;
  }
  async findByEmail(email) {
    const normalized = email.trim().toLowerCase();
    for (const u of this.users.values()) {
      if (u.email.toLowerCase() === normalized) {
        return { ...u };
      }
    }
    return null;
  }
  async findByGoogleId(googleId) {
    for (const u of this.users.values()) {
      if (u.googleId === googleId) {
        return { ...u };
      }
    }
    return null;
  }
  async create(userData) {
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const id = `user_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
    const user = {
      ...userData,
      id,
      rewardPoints: userData.rewardPoints || 0,
      createdAt: now,
      updatedAt: now
    };
    this.users.set(id, user);
    return { ...user };
  }
  async update(id, updates) {
    const existing = this.users.get(id);
    if (!existing) return null;
    const updated = {
      ...existing,
      ...updates,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    this.users.set(id, updated);
    return { ...updated };
  }
  async updatePoints(id, deltaPoints) {
    const user = this.users.get(id);
    if (!user) return 0;
    user.rewardPoints = Math.max(0, user.rewardPoints + deltaPoints);
    user.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
    this.users.set(id, user);
    return user.rewardPoints;
  }
  async getAll(filter) {
    let list = Array.from(this.users.values());
    if (filter?.role) {
      list = list.filter((u) => u.role === filter.role);
    }
    return list.map((u) => ({ ...u }));
  }
};
var userRepository = new UserRepository();

// server/src/config/env.ts
var import_dotenv = __toESM(require("dotenv"), 1);
import_dotenv.default.config();
var config = {
  port: parseInt(process.env.PORT || "3000", 10),
  nodeEnv: process.env.NODE_ENV || "development",
  appUrl: process.env.APP_URL || "http://localhost:3000",
  jwtSecret: process.env.JWT_SECRET || "eco-nepal-civic-secret-key-2026-ktm",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  mongoUri: process.env.MONGO_URI || "",
  googleClientId: process.env.GOOGLE_CLIENT_ID || "",
  googleClientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
  googleCallbackUrl: process.env.GOOGLE_CALLBACK_URL || ""
};

// server/src/services/AuthService.ts
var AuthService = class {
  constructor(userRepo = userRepository) {
    this.userRepo = userRepo;
  }
  generateToken(user) {
    const payload = {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      wardNumber: user.wardNumber,
      municipality: user.municipality
    };
    return import_jsonwebtoken.default.sign(payload, config.jwtSecret, { expiresIn: "7d" });
  }
  async register(data) {
    const existing = await this.userRepo.findByEmail(data.email);
    if (existing) {
      throw new Error("An account with this email address already exists.");
    }
    const salt = await import_bcryptjs2.default.genSalt(10);
    const passwordHash = await import_bcryptjs2.default.hash(data.password, salt);
    const role = data.role && ["CITIZEN", "COLLECTOR", "ADMIN"].includes(data.role) ? data.role : "CITIZEN";
    const newUser = await this.userRepo.create({
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      passwordHash,
      phone: data.phone?.trim() || "+977-9800000000",
      role,
      wardNumber: data.wardNumber || 3,
      municipality: data.municipality || "Kathmandu Metropolitan City",
      rewardPoints: 10,
      // Initial 10 welcome Eco Points
      avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(data.name)}`
    });
    const token = this.generateToken(newUser);
    const sanitizedUser = { ...newUser };
    delete sanitizedUser.passwordHash;
    return { user: sanitizedUser, token };
  }
  async login(email, password) {
    const user = await this.userRepo.findByEmail(email);
    if (!user) {
      throw new Error("Invalid email or password.");
    }
    if (!user.passwordHash) {
      throw new Error("Account was created with social login. Please use Google Sign-In.");
    }
    const isMatch = await import_bcryptjs2.default.compare(password, user.passwordHash);
    if (!isMatch) {
      throw new Error("Invalid email or password.");
    }
    const token = this.generateToken(user);
    const sanitizedUser = { ...user };
    delete sanitizedUser.passwordHash;
    return { user: sanitizedUser, token };
  }
  async googleLogin(googleData) {
    let user = await this.userRepo.findByGoogleId(googleData.googleId);
    if (!user) {
      user = await this.userRepo.findByEmail(googleData.email);
      if (user) {
        user = await this.userRepo.update(user.id, {
          googleId: googleData.googleId,
          avatarUrl: googleData.avatarUrl || user.avatarUrl
        });
      } else {
        user = await this.userRepo.create({
          name: googleData.name,
          email: googleData.email.toLowerCase(),
          googleId: googleData.googleId,
          role: "CITIZEN",
          avatarUrl: googleData.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(googleData.name)}`,
          wardNumber: 3,
          municipality: "Kathmandu Metropolitan City",
          rewardPoints: 20
          // 20 welcome points for digital civic sign-in
        });
      }
    }
    if (!user) {
      throw new Error("Could not authenticate user with Google.");
    }
    const token = this.generateToken(user);
    const sanitizedUser = { ...user };
    delete sanitizedUser.passwordHash;
    return { user: sanitizedUser, token };
  }
  async getMe(userId) {
    const user = await this.userRepo.findById(userId);
    if (!user) return null;
    const sanitized = { ...user };
    delete sanitized.passwordHash;
    return sanitized;
  }
};
var authService = new AuthService();

// server/src/utils/responseHelper.ts
function sendSuccess(res, data, message = "Operation completed successfully", statusCode = 200) {
  const responsePayload = {
    success: true,
    message,
    data
  };
  return res.status(statusCode).json(responsePayload);
}
function sendError(res, message, statusCode = 400, errorCode = "BAD_REQUEST") {
  const responsePayload = {
    success: false,
    message,
    errorCode
  };
  return res.status(statusCode).json(responsePayload);
}

// server/src/controllers/AuthController.ts
var AuthController = class {
  async register(req, res) {
    try {
      const { name, email, password, role, phone, wardNumber, municipality } = req.body;
      if (!name || !email || !password) {
        sendError(res, "Name, email, and password are required.", 400, "VALIDATION_ERROR");
        return;
      }
      if (password.length < 6) {
        sendError(res, "Password must be at least 6 characters long.", 400, "VALIDATION_ERROR");
        return;
      }
      const result = await authService.register({
        name,
        email,
        password,
        role,
        phone,
        wardNumber: wardNumber ? parseInt(wardNumber, 10) : void 0,
        municipality
      });
      sendSuccess(res, result, "Account registered successfully", 201);
    } catch (err) {
      sendError(res, err.message, 400, "REGISTRATION_FAILED");
    }
  }
  async login(req, res) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        sendError(res, "Email and password are required.", 400, "VALIDATION_ERROR");
        return;
      }
      const result = await authService.login(email, password);
      sendSuccess(res, result, "Logged in successfully");
    } catch (err) {
      sendError(res, err.message, 401, "LOGIN_FAILED");
    }
  }
  async googleAuth(req, res) {
    try {
      const { googleId, email, name, avatarUrl } = req.body;
      if (!email || !name) {
        sendError(res, "Google email and name are required.", 400, "VALIDATION_ERROR");
        return;
      }
      const gId = googleId || `google_${Date.now()}`;
      const result = await authService.googleLogin({
        googleId: gId,
        email,
        name,
        avatarUrl
      });
      sendSuccess(res, result, "Google authentication successful");
    } catch (err) {
      sendError(res, err.message, 400, "OAUTH_FAILED");
    }
  }
  async getMe(req, res) {
    try {
      if (!req.user) {
        sendError(res, "Unauthenticated", 401, "UNAUTHORIZED");
        return;
      }
      const user = await authService.getMe(req.user.id);
      sendSuccess(res, { user }, "User profile retrieved");
    } catch (err) {
      sendError(res, err.message, 500, "FETCH_ME_ERROR");
    }
  }
};
var authController = new AuthController();

// server/src/middleware/authMiddleware.ts
var import_jsonwebtoken2 = __toESM(require("jsonwebtoken"), 1);
async function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : null;
  if (!token) {
    sendError(res, "Authentication token required.", 401, "UNAUTHORIZED");
    return;
  }
  try {
    const decoded = import_jsonwebtoken2.default.verify(token, config.jwtSecret);
    const user = await userRepository.findById(decoded.id);
    if (!user) {
      sendError(res, "User session invalid or user not found.", 401, "USER_NOT_FOUND");
      return;
    }
    req.user = user;
    next();
  } catch (err) {
    sendError(res, "Invalid or expired session token.", 403, "TOKEN_EXPIRED_OR_INVALID");
  }
}
function requireRoles(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      sendError(res, "Authentication required.", 401, "UNAUTHORIZED");
      return;
    }
    if (!roles.includes(req.user.role)) {
      sendError(
        res,
        `Access denied. Requires one of roles: ${roles.join(", ")}`,
        403,
        "FORBIDDEN"
      );
      return;
    }
    next();
  };
}

// server/src/routes/authRoutes.ts
var router = (0, import_express.Router)();
router.post("/register", (req, res) => authController.register(req, res));
router.post("/login", (req, res) => authController.login(req, res));
router.post("/google", (req, res) => authController.googleAuth(req, res));
router.get("/me", authenticateToken, (req, res) => authController.getMe(req, res));
var authRoutes_default = router;

// server/src/routes/reportRoutes.ts
var import_express2 = require("express");

// server/src/repositories/ReportRepository.ts
var ReportRepository = class {
  constructor() {
    this.reports = /* @__PURE__ */ new Map();
    this.counter = 100;
    SEED_REPORTS.forEach((r) => {
      this.reports.set(r.id, JSON.parse(JSON.stringify(r)));
    });
  }
  async create(reportData) {
    const now = (/* @__PURE__ */ new Date()).toISOString();
    this.counter += 1;
    const year = (/* @__PURE__ */ new Date()).getFullYear();
    const cityCode = reportData.location.municipality.toLowerCase().includes("lalitpur") ? "LAL" : reportData.location.municipality.toLowerCase().includes("bhaktapur") ? "BKT" : "KTM";
    const reportCode = `ECO-${cityCode}-${year}-${String(this.counter).padStart(3, "0")}`;
    const id = `rep_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
    const initialHistoryEntry = {
      id: `hist_${Date.now()}`,
      status: reportData.status || "SUBMITTED",
      changedByUserId: reportData.citizenId,
      changedByName: reportData.citizenName,
      changedByRole: "CITIZEN",
      timestamp: now,
      note: "Report registered with location and photo evidence."
    };
    const newReport = {
      ...reportData,
      id,
      reportCode,
      status: reportData.status || "SUBMITTED",
      statusHistory: [initialHistoryEntry],
      createdAt: now,
      updatedAt: now
    };
    this.reports.set(id, newReport);
    return JSON.parse(JSON.stringify(newReport));
  }
  async findById(id) {
    const report = this.reports.get(id);
    return report ? JSON.parse(JSON.stringify(report)) : null;
  }
  async findByReportCode(code) {
    const normalized = code.trim().toUpperCase();
    for (const r of this.reports.values()) {
      if (r.reportCode.toUpperCase() === normalized) {
        return JSON.parse(JSON.stringify(r));
      }
    }
    return null;
  }
  async find(filters) {
    let list = Array.from(this.reports.values());
    if (filters) {
      if (filters.status) {
        if (Array.isArray(filters.status)) {
          list = list.filter((r) => filters.status.includes(r.status));
        } else {
          list = list.filter((r) => r.status === filters.status);
        }
      }
      if (filters.citizenId) {
        list = list.filter((r) => r.citizenId === filters.citizenId);
      }
      if (filters.assignedCollectorId) {
        list = list.filter((r) => r.assignedCollectorId === filters.assignedCollectorId);
      }
      if (filters.wasteCategory) {
        list = list.filter((r) => r.wasteCategory.toLowerCase() === filters.wasteCategory.toLowerCase());
      }
      if (filters.urgency) {
        list = list.filter((r) => r.urgency === filters.urgency);
      }
      if (filters.wardNumber !== void 0) {
        list = list.filter((r) => r.location.wardNumber === filters.wardNumber);
      }
      if (filters.search) {
        const q = filters.search.toLowerCase().trim();
        list = list.filter(
          (r) => r.reportCode.toLowerCase().includes(q) || r.description.toLowerCase().includes(q) || r.wasteCategory.toLowerCase().includes(q) || r.citizenName.toLowerCase().includes(q) || r.location.address.toLowerCase().includes(q) || r.assignedCollectorName && r.assignedCollectorName.toLowerCase().includes(q)
        );
      }
    }
    const sortBy = filters?.sortBy || "createdAt";
    const sortOrder = filters?.sortOrder || "desc";
    list.sort((a, b) => {
      const valA = a[sortBy] || "";
      const valB = b[sortBy] || "";
      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });
    const page = Math.max(1, filters?.page || 1);
    const limit = Math.max(1, filters?.limit || 20);
    const total = list.length;
    const totalPages = Math.ceil(total / limit) || 1;
    const startIndex = (page - 1) * limit;
    const paginated = list.slice(startIndex, startIndex + limit);
    return {
      reports: paginated.map((r) => JSON.parse(JSON.stringify(r))),
      total,
      page,
      limit,
      totalPages
    };
  }
  async update(id, updates) {
    const existing = this.reports.get(id);
    if (!existing) return null;
    const updated = {
      ...existing,
      ...updates,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    this.reports.set(id, updated);
    return JSON.parse(JSON.stringify(updated));
  }
  async addStatusHistory(id, entry) {
    const report = this.reports.get(id);
    if (!report) return null;
    const newEntry = {
      ...entry,
      id: `hist_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    };
    report.status = entry.status;
    report.statusHistory.push(newEntry);
    report.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
    this.reports.set(id, report);
    return JSON.parse(JSON.stringify(report));
  }
  async delete(id) {
    return this.reports.delete(id);
  }
  async getAnalyticsSummary() {
    const all = Array.from(this.reports.values());
    const categoryCounts = {};
    const wardCounts = {};
    let submitted = 0;
    let underReview = 0;
    let verified = 0;
    let assigned = 0;
    let inProgress = 0;
    let completed = 0;
    let rejected = 0;
    all.forEach((r) => {
      categoryCounts[r.wasteCategory] = (categoryCounts[r.wasteCategory] || 0) + 1;
      const wardKey = `Ward ${r.location.wardNumber || "General"}`;
      wardCounts[wardKey] = (wardCounts[wardKey] || 0) + 1;
      if (r.status === "SUBMITTED") submitted++;
      else if (r.status === "UNDER_REVIEW") underReview++;
      else if (r.status === "VERIFIED") verified++;
      else if (r.status === "ASSIGNED") assigned++;
      else if (r.status === "COLLECTOR_EN_ROUTE" || r.status === "COLLECTED") inProgress++;
      else if (r.status === "VERIFIED_COMPLETED") completed++;
      else if (r.status === "REJECTED") rejected++;
    });
    return {
      totalReports: all.length,
      submitted,
      underReview,
      verified,
      assigned,
      inProgress,
      completed,
      rejected,
      categoryCounts,
      wardCounts
    };
  }
};
var reportRepository = new ReportRepository();

// server/src/repositories/CollectorRepository.ts
var CollectorRepository = class {
  constructor() {
    this.collectors = /* @__PURE__ */ new Map();
    SEED_COLLECTORS.forEach((c) => {
      this.collectors.set(c.id, { ...c });
    });
  }
  async findById(id) {
    const col = this.collectors.get(id);
    return col ? { ...col } : null;
  }
  async findByUserId(userId) {
    for (const c of this.collectors.values()) {
      if (c.userId === userId) {
        return { ...c };
      }
    }
    return null;
  }
  async getAll(filter) {
    let list = Array.from(this.collectors.values());
    if (filter?.status) {
      list = list.filter((c) => c.status === filter.status);
    }
    if (filter?.wardNumber !== void 0) {
      list = list.filter((c) => c.wardNumber === filter.wardNumber);
    }
    return list.map((c) => ({ ...c }));
  }
  async create(profileData) {
    const id = `collector_prof_${Date.now()}`;
    const profile = {
      ...profileData,
      id,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    this.collectors.set(id, profile);
    return { ...profile };
  }
  async update(id, updates) {
    const existing = this.collectors.get(id);
    if (!existing) return null;
    const updated = {
      ...existing,
      ...updates
    };
    this.collectors.set(id, updated);
    return { ...updated };
  }
  async updateLocation(id, location) {
    return this.update(id, { currentLocation: location });
  }
  async incrementCompletedCount(id) {
    const existing = this.collectors.get(id);
    if (!existing) return 0;
    existing.completedPickupsCount = (existing.completedPickupsCount || 0) + 1;
    this.collectors.set(id, existing);
    return existing.completedPickupsCount;
  }
};
var collectorRepository = new CollectorRepository();

// server/src/repositories/NotificationRepository.ts
var NotificationRepository = class {
  constructor() {
    this.notifications = [];
    this.notifications = [...SEED_NOTIFICATIONS];
  }
  async create(notifData) {
    const notif = {
      ...notifData,
      id: `notif_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    this.notifications.unshift(notif);
    return { ...notif };
  }
  async findByUserId(userId) {
    return this.notifications.filter((n) => n.userId === userId).map((n) => ({ ...n }));
  }
  async markAsRead(id, userId) {
    const item = this.notifications.find((n) => n.id === id && n.userId === userId);
    if (!item) return false;
    item.read = true;
    return true;
  }
  async markAllAsRead(userId) {
    let count = 0;
    this.notifications.forEach((n) => {
      if (n.userId === userId && !n.read) {
        n.read = true;
        count++;
      }
    });
    return count;
  }
};
var notificationRepository = new NotificationRepository();

// server/src/services/NotificationService.ts
var NotificationService = class {
  constructor(notifRepo = notificationRepository) {
    this.notifRepo = notifRepo;
  }
  async notify(userId, title, message, type = "INFO", reportId) {
    return this.notifRepo.create({
      userId,
      title,
      message,
      type,
      reportId,
      read: false
    });
  }
  async getUserNotifications(userId) {
    return this.notifRepo.findByUserId(userId);
  }
  async markAsRead(id, userId) {
    return this.notifRepo.markAsRead(id, userId);
  }
  async markAllAsRead(userId) {
    return this.notifRepo.markAllAsRead(userId);
  }
};
var notificationService = new NotificationService();

// server/src/services/ReportService.ts
var ReportService = class {
  constructor(reportRepo = reportRepository, collectorRepo = collectorRepository) {
    this.reportRepo = reportRepo;
    this.collectorRepo = collectorRepo;
  }
  async createReport(citizen, data) {
    if (!data.imageUrl) {
      throw new Error("A clear photograph of the waste is mandatory for verification.");
    }
    if (!data.location || typeof data.location.latitude !== "number" || typeof data.location.longitude !== "number") {
      throw new Error("Valid GPS latitude and longitude coordinates are required.");
    }
    if (!data.description || data.description.trim().length < 5) {
      throw new Error("Please provide a descriptive explanation (minimum 5 characters).");
    }
    const report = await this.reportRepo.create({
      citizenId: citizen.id,
      citizenName: citizen.name,
      citizenEmail: citizen.email,
      citizenPhone: citizen.phone,
      wasteCategory: data.wasteCategory,
      description: data.description.trim(),
      imageUrl: data.imageUrl,
      urgency: data.urgency || "MEDIUM",
      location: {
        latitude: data.location.latitude,
        longitude: data.location.longitude,
        address: data.location.address || "Kathmandu Valley, Nepal",
        wardNumber: data.location.wardNumber || citizen.wardNumber || 3,
        municipality: data.location.municipality || citizen.municipality || "Kathmandu Metropolitan City",
        landmark: data.location.landmark
      },
      status: "SUBMITTED"
    });
    await notificationService.notify(
      citizen.id,
      "Waste Report Registered",
      `Your report (${report.reportCode}) has been registered and queued for municipal inspection.`,
      "INFO",
      report.id
    );
    return report;
  }
  async getReports(user, filters) {
    const queryFilters = { ...filters };
    if (user.role === "CITIZEN") {
      queryFilters.citizenId = user.id;
    } else if (user.role === "COLLECTOR") {
      const collectorProfile = await this.collectorRepo.findByUserId(user.id);
      if (collectorProfile) {
        queryFilters.assignedCollectorId = collectorProfile.id;
      }
    }
    return this.reportRepo.find(queryFilters);
  }
  async getReportById(id, user) {
    const report = await this.reportRepo.findById(id);
    if (!report) {
      throw new Error("Waste report not found.");
    }
    if (user.role === "CITIZEN" && report.citizenId !== user.id) {
      throw new Error("Unauthorized to view this report.");
    }
    return report;
  }
  async verifyReport(reportId, admin, notes, urgencyOverride) {
    const report = await this.reportRepo.findById(reportId);
    if (!report) throw new Error("Report not found.");
    if (report.status !== "SUBMITTED" && report.status !== "UNDER_REVIEW") {
      throw new Error(`Cannot verify a report that is already ${report.status}`);
    }
    const updates = {
      verificationNotes: notes || "Verified by municipal authority."
    };
    if (urgencyOverride) {
      updates.urgency = urgencyOverride;
    }
    await this.reportRepo.update(reportId, updates);
    const updated = await this.reportRepo.addStatusHistory(reportId, {
      status: "VERIFIED",
      changedByUserId: admin.id,
      changedByName: admin.name,
      changedByRole: "ADMIN",
      note: notes || "Report verified by municipal waste department."
    });
    await notificationService.notify(
      report.citizenId,
      "Report Verified by Municipality",
      `Your report ${report.reportCode} has been verified and will be assigned to a field collector shortly.`,
      "SUCCESS",
      report.id
    );
    return updated;
  }
  async rejectReport(reportId, admin, reason) {
    const report = await this.reportRepo.findById(reportId);
    if (!report) throw new Error("Report not found.");
    if (!reason || reason.trim().length < 5) {
      throw new Error("Please provide an explicit rejection reason for citizen transparency.");
    }
    await this.reportRepo.update(reportId, {
      verificationNotes: `Rejected: ${reason}`
    });
    const updated = await this.reportRepo.addStatusHistory(reportId, {
      status: "REJECTED",
      changedByUserId: admin.id,
      changedByName: admin.name,
      changedByRole: "ADMIN",
      note: `Rejected: ${reason}`
    });
    await notificationService.notify(
      report.citizenId,
      "Report Rejected",
      `Your report ${report.reportCode} could not be approved: ${reason}`,
      "WARNING",
      report.id
    );
    return updated;
  }
  async assignCollector(reportId, collectorProfileId, admin, assignmentNotes) {
    const report = await this.reportRepo.findById(reportId);
    if (!report) throw new Error("Report not found.");
    const collector = await this.collectorRepo.findById(collectorProfileId);
    if (!collector) throw new Error("Collector profile not found.");
    await this.reportRepo.update(reportId, {
      assignedCollectorId: collector.id,
      assignedCollectorName: collector.name,
      assignedCollectorPhone: collector.phone
    });
    const updated = await this.reportRepo.addStatusHistory(reportId, {
      status: "ASSIGNED",
      changedByUserId: admin.id,
      changedByName: admin.name,
      changedByRole: "ADMIN",
      note: `Assigned to collector ${collector.name} (${collector.vehicleNumber}). ${assignmentNotes || ""}`
    });
    await notificationService.notify(
      collector.userId,
      "New Pickup Task Assigned",
      `Task ${report.reportCode} at ${report.location.address} assigned to you.`,
      "ALERT",
      report.id
    );
    await notificationService.notify(
      report.citizenId,
      "Collector Assigned",
      `Field collector ${collector.name} has been assigned to pick up waste report ${report.reportCode}.`,
      "INFO",
      report.id
    );
    return updated;
  }
  async cancelReport(reportId, citizen, reason) {
    const report = await this.reportRepo.findById(reportId);
    if (!report) throw new Error("Report not found.");
    if (report.citizenId !== citizen.id && citizen.role !== "ADMIN") {
      throw new Error("Unauthorized to cancel this report.");
    }
    if (report.status === "COLLECTED" || report.status === "VERIFIED_COMPLETED") {
      throw new Error("Cannot cancel a task that has already been collected.");
    }
    const updated = await this.reportRepo.addStatusHistory(reportId, {
      status: "CANCELLED",
      changedByUserId: citizen.id,
      changedByName: citizen.name,
      changedByRole: citizen.role,
      note: reason || "Cancelled by reporting citizen."
    });
    return updated;
  }
};
var reportService = new ReportService();

// server/src/controllers/ReportController.ts
var ReportController = class {
  async create(req, res) {
    try {
      if (!req.user) {
        sendError(res, "Authentication required", 401, "UNAUTHORIZED");
        return;
      }
      const { wasteCategory, description, imageUrl, urgency, location } = req.body;
      if (!wasteCategory || !imageUrl || !location) {
        sendError(res, "Waste category, image, and location coordinates are required.", 400, "VALIDATION_ERROR");
        return;
      }
      const report = await reportService.createReport(req.user, {
        wasteCategory,
        description,
        imageUrl,
        urgency,
        location
      });
      sendSuccess(res, report, "Waste report registered successfully", 201);
    } catch (err) {
      sendError(res, err.message, 400, "CREATE_REPORT_FAILED");
    }
  }
  async getAll(req, res) {
    try {
      if (!req.user) {
        sendError(res, "Authentication required", 401, "UNAUTHORIZED");
        return;
      }
      const { status, wasteCategory, urgency, wardNumber, search, page, limit, sortBy, sortOrder } = req.query;
      const result = await reportService.getReports(req.user, {
        status,
        wasteCategory,
        urgency,
        wardNumber: wardNumber ? parseInt(wardNumber, 10) : void 0,
        search,
        page: page ? parseInt(page, 10) : 1,
        limit: limit ? parseInt(limit, 10) : 20,
        sortBy,
        sortOrder
      });
      sendSuccess(res, result, "Reports retrieved successfully");
    } catch (err) {
      sendError(res, err.message, 500, "FETCH_REPORTS_FAILED");
    }
  }
  async getById(req, res) {
    try {
      if (!req.user) {
        sendError(res, "Authentication required", 401, "UNAUTHORIZED");
        return;
      }
      const report = await reportService.getReportById(req.params.id, req.user);
      sendSuccess(res, report, "Report details retrieved");
    } catch (err) {
      sendError(res, err.message, 404, "REPORT_NOT_FOUND");
    }
  }
  async verify(req, res) {
    try {
      if (!req.user || req.user.role !== "ADMIN") {
        sendError(res, "Only municipal administrators can verify reports.", 403, "FORBIDDEN");
        return;
      }
      const { notes, urgencyOverride } = req.body;
      const report = await reportService.verifyReport(req.params.id, req.user, notes, urgencyOverride);
      sendSuccess(res, report, "Report verified successfully");
    } catch (err) {
      sendError(res, err.message, 400, "VERIFY_REPORT_FAILED");
    }
  }
  async reject(req, res) {
    try {
      if (!req.user || req.user.role !== "ADMIN") {
        sendError(res, "Only municipal administrators can reject reports.", 403, "FORBIDDEN");
        return;
      }
      const { reason } = req.body;
      const report = await reportService.rejectReport(req.params.id, req.user, reason);
      sendSuccess(res, report, "Report rejected");
    } catch (err) {
      sendError(res, err.message, 400, "REJECT_REPORT_FAILED");
    }
  }
  async assign(req, res) {
    try {
      if (!req.user || req.user.role !== "ADMIN") {
        sendError(res, "Only municipal administrators can assign collectors.", 403, "FORBIDDEN");
        return;
      }
      const { collectorProfileId, notes } = req.body;
      if (!collectorProfileId) {
        sendError(res, "collectorProfileId is required.", 400, "VALIDATION_ERROR");
        return;
      }
      const report = await reportService.assignCollector(req.params.id, collectorProfileId, req.user, notes);
      sendSuccess(res, report, "Collector assigned successfully");
    } catch (err) {
      sendError(res, err.message, 400, "ASSIGN_COLLECTOR_FAILED");
    }
  }
  async cancel(req, res) {
    try {
      if (!req.user) {
        sendError(res, "Authentication required", 401, "UNAUTHORIZED");
        return;
      }
      const { reason } = req.body;
      const report = await reportService.cancelReport(req.params.id, req.user, reason);
      sendSuccess(res, report, "Report cancelled");
    } catch (err) {
      sendError(res, err.message, 400, "CANCEL_REPORT_FAILED");
    }
  }
};
var reportController = new ReportController();

// server/src/routes/reportRoutes.ts
var router2 = (0, import_express2.Router)();
router2.post("/", authenticateToken, (req, res) => reportController.create(req, res));
router2.get("/", authenticateToken, (req, res) => reportController.getAll(req, res));
router2.get("/:id", authenticateToken, (req, res) => reportController.getById(req, res));
router2.post(
  "/:id/verify",
  authenticateToken,
  requireRoles("ADMIN"),
  (req, res) => reportController.verify(req, res)
);
router2.post(
  "/:id/reject",
  authenticateToken,
  requireRoles("ADMIN"),
  (req, res) => reportController.reject(req, res)
);
router2.post(
  "/:id/assign",
  authenticateToken,
  requireRoles("ADMIN"),
  (req, res) => reportController.assign(req, res)
);
router2.post(
  "/:id/cancel",
  authenticateToken,
  (req, res) => reportController.cancel(req, res)
);
var reportRoutes_default = router2;

// server/src/routes/collectorRoutes.ts
var import_express3 = require("express");

// server/src/repositories/RewardRepository.ts
var RewardRepository = class {
  constructor() {
    this.transactions = [];
    this.transactions = [...SEED_REWARDS];
  }
  async createTransaction(txData) {
    const newTx = {
      ...txData,
      id: `rew_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    };
    this.transactions.unshift(newTx);
    return { ...newTx };
  }
  async findByUserId(userId) {
    return this.transactions.filter((t) => t.userId === userId).map((t) => ({ ...t }));
  }
  async getAll() {
    return this.transactions.map((t) => ({ ...t }));
  }
};
var rewardRepository = new RewardRepository();

// server/src/services/RewardService.ts
var AVAILABLE_REWARDS_CATALOG = [
  {
    id: "rew_item_1",
    title: "15% Municipal Property Sanitation Tax Discount",
    pointsRequired: 150,
    category: "TAX_REBATE",
    partnerName: "Kathmandu Metropolitan City Revenue Dept",
    description: "Official tax discount certificate on annual municipal property sanitation levy.",
    badge: "Municipal Verified"
  },
  {
    id: "rew_item_2",
    title: "NPR 250 Clean Grocery Voucher",
    pointsRequired: 80,
    category: "VOUCHER",
    partnerName: "Bhat-Bhateni Supermarket",
    description: "Redeemable on organic and eco-friendly home grocery items at all branches.",
    badge: "Eco Shopping"
  },
  {
    id: "rew_item_3",
    title: "Home Composting Bin Starter Kit (50% Off)",
    pointsRequired: 60,
    category: "COMMUNITY",
    partnerName: "Doko Recyclers Nepal",
    description: "Aerobic waste composting bin with bokashi bran for household kitchen segregation.",
    badge: "Zero Waste"
  },
  {
    id: "rew_item_4",
    title: "Kathmandu Green Citizen Tree Planting Certificate",
    pointsRequired: 40,
    category: "COMMUNITY",
    partnerName: "Nepal Forest & Environment Department",
    description: "A native sapling planted along Ring Road Green Corridor in your honor.",
    badge: "Environmental Pioneer"
  }
];
var RewardService = class {
  constructor(rewardRepo = rewardRepository, userRepo = userRepository) {
    this.rewardRepo = rewardRepo;
    this.userRepo = userRepo;
    // Configurable reward policy
    this.basePoints = 10;
    this.recyclableBonus = 10;
    this.urgentHazardousBonus = 5;
  }
  calculatePoints(category, urgency) {
    const breakdown = [`Base valid civic report: +${this.basePoints} pts`];
    let total = this.basePoints;
    const recyclableCategories = ["Plastic", "Paper", "Glass", "Metal", "Electronic Waste"];
    if (recyclableCategories.includes(category)) {
      total += this.recyclableBonus;
      breakdown.push(`Recyclable segregation incentive (${category}): +${this.recyclableBonus} pts`);
    }
    if (urgency === "HIGH" || urgency === "CRITICAL") {
      total += this.urgentHazardousBonus;
      breakdown.push(`High priority public hazard report: +${this.urgentHazardousBonus} pts`);
    }
    return { total, breakdown };
  }
  async awardPointsForReport(userId, reportId, category, urgency) {
    const { total, breakdown } = this.calculatePoints(category, urgency);
    const transaction = await this.rewardRepo.createTransaction({
      userId,
      reportId,
      points: total,
      type: "EARNED",
      title: `Waste Collection Verified (+${total} Points)`,
      description: breakdown.join(" | ")
    });
    await this.userRepo.updatePoints(userId, total);
    await notificationService.notify(
      userId,
      "Eco Reward Points Awarded!",
      `Congratulations! You earned ${total} Eco Points for verified civic waste collection.`,
      "SUCCESS",
      reportId
    );
    return transaction;
  }
  async getUserRewardSummary(userId) {
    const user = await this.userRepo.findById(userId);
    const history = await this.rewardRepo.findByUserId(userId);
    return {
      currentPoints: user?.rewardPoints || 0,
      history,
      availableCatalog: AVAILABLE_REWARDS_CATALOG
    };
  }
  async redeemReward(userId, rewardItemId) {
    const item = AVAILABLE_REWARDS_CATALOG.find((r) => r.id === rewardItemId);
    if (!item) {
      throw new Error("Selected reward item was not found in catalog.");
    }
    const user = await this.userRepo.findById(userId);
    if (!user) throw new Error("User not found.");
    if (user.rewardPoints < item.pointsRequired) {
      throw new Error(
        `Insufficient points. You need ${item.pointsRequired} points but have ${user.rewardPoints}.`
      );
    }
    await this.userRepo.updatePoints(userId, -item.pointsRequired);
    const tx = await this.rewardRepo.createTransaction({
      userId,
      points: -item.pointsRequired,
      type: "REDEEMED",
      title: `Redeemed: ${item.title}`,
      description: `Coupon voucher code generated: ECO-VOUCHER-${Math.random().toString(36).substring(2, 8).toUpperCase()}`
    });
    await notificationService.notify(
      userId,
      "Reward Redeemed Successfully",
      `You redeemed "${item.title}". Voucher code has been activated for partner use.`,
      "SUCCESS"
    );
    return {
      transaction: tx,
      voucherCode: `ECO-${item.category}-${Date.now().toString(36).toUpperCase()}`,
      newBalance: user.rewardPoints - item.pointsRequired
    };
  }
};
var rewardService = new RewardService();

// server/src/services/CollectorService.ts
var CollectorService = class {
  constructor(collectorRepo = collectorRepository, reportRepo = reportRepository) {
    this.collectorRepo = collectorRepo;
    this.reportRepo = reportRepo;
  }
  async getCollectorProfileByUserId(userId) {
    return this.collectorRepo.findByUserId(userId);
  }
  async getAllCollectors(status, wardNumber) {
    return this.collectorRepo.getAll({ status, wardNumber });
  }
  async getAssignedTasks(collectorUser, statusGroup) {
    const profile = await this.collectorRepo.findByUserId(collectorUser.id);
    if (!profile) {
      throw new Error("Collector profile not found for this user account.");
    }
    let statusFilter;
    if (statusGroup === "PENDING") {
      statusFilter = ["ASSIGNED"];
    } else if (statusGroup === "IN_PROGRESS") {
      statusFilter = ["COLLECTOR_EN_ROUTE"];
    } else if (statusGroup === "COMPLETED") {
      statusFilter = ["COLLECTED", "VERIFIED_COMPLETED"];
    }
    const result = await this.reportRepo.find({
      assignedCollectorId: profile.id,
      status: statusFilter,
      limit: 100,
      sortBy: "createdAt",
      sortOrder: "desc"
    });
    return result.reports;
  }
  async acceptTask(reportId, collectorUser) {
    const profile = await this.collectorRepo.findByUserId(collectorUser.id);
    if (!profile) throw new Error("Collector profile not found.");
    const report = await this.reportRepo.findById(reportId);
    if (!report) throw new Error("Report not found.");
    if (report.assignedCollectorId && report.assignedCollectorId !== profile.id) {
      throw new Error("This report is assigned to another field collector.");
    }
    const updated = await this.reportRepo.addStatusHistory(reportId, {
      status: "ASSIGNED",
      changedByUserId: collectorUser.id,
      changedByName: collectorUser.name,
      changedByRole: "COLLECTOR",
      note: `Accepted by collector ${profile.name} (${profile.vehicleNumber})`
    });
    await notificationService.notify(
      report.citizenId,
      "Collector Accepted Task",
      `Collector ${profile.name} has accepted your report ${report.reportCode} and will be dispatching soon.`,
      "INFO",
      report.id
    );
    return updated;
  }
  async startEnRoute(reportId, collectorUser) {
    const profile = await this.collectorRepo.findByUserId(collectorUser.id);
    if (!profile) throw new Error("Collector profile not found.");
    const report = await this.reportRepo.findById(reportId);
    if (!report) throw new Error("Report not found.");
    const updated = await this.reportRepo.addStatusHistory(reportId, {
      status: "COLLECTOR_EN_ROUTE",
      changedByUserId: collectorUser.id,
      changedByName: collectorUser.name,
      changedByRole: "COLLECTOR",
      note: `Collector is on the way with ${profile.vehicleType} (${profile.vehicleNumber}).`
    });
    await notificationService.notify(
      report.citizenId,
      "Waste Collector En Route",
      `Collector ${profile.name} is on the way to ${report.location.address} to pick up the reported waste.`,
      "INFO",
      report.id
    );
    return updated;
  }
  async submitCollectionProof(reportId, collectorUser, proofData) {
    const profile = await this.collectorRepo.findByUserId(collectorUser.id);
    if (!profile) throw new Error("Collector profile not found.");
    const report = await this.reportRepo.findById(reportId);
    if (!report) throw new Error("Report not found.");
    const now = (/* @__PURE__ */ new Date()).toISOString();
    await this.reportRepo.update(reportId, {
      collectionProof: {
        proofImageUrl: proofData.proofImageUrl || report.imageUrl,
        remarks: proofData.remarks || "Collected and swept clean.",
        collectedWeightKg: proofData.collectedWeightKg || 25,
        collectedAt: now
      }
    });
    const updated = await this.reportRepo.addStatusHistory(reportId, {
      status: "COLLECTED",
      changedByUserId: collectorUser.id,
      changedByName: collectorUser.name,
      changedByRole: "COLLECTOR",
      note: `Waste collected: ${proofData.collectedWeightKg || 25} kg. Remarks: ${proofData.remarks}`
    });
    await rewardService.awardPointsForReport(
      report.citizenId,
      report.id,
      report.wasteCategory,
      report.urgency
    );
    await this.collectorRepo.incrementCompletedCount(profile.id);
    const finalReport = await this.reportRepo.addStatusHistory(reportId, {
      status: "VERIFIED_COMPLETED",
      changedByUserId: collectorUser.id,
      changedByName: "Municipal Dispatch Automation",
      changedByRole: "ADMIN",
      note: "Collection proof verified. Site cleared and citizen rewarded."
    });
    await notificationService.notify(
      report.citizenId,
      "Waste Successfully Collected & Cleared",
      `Thank you! Waste report ${report.reportCode} has been collected and cleared. Your rewards have been credited.`,
      "SUCCESS",
      report.id
    );
    return finalReport;
  }
  async updateLiveLocation(collectorUser, coords) {
    const profile = await this.collectorRepo.findByUserId(collectorUser.id);
    if (!profile) return null;
    return this.collectorRepo.updateLocation(profile.id, coords);
  }
};
var collectorService = new CollectorService();

// server/src/controllers/CollectorController.ts
var CollectorController = class {
  async getAll(req, res) {
    try {
      const { status, wardNumber } = req.query;
      const collectors = await collectorService.getAllCollectors(
        status,
        wardNumber ? parseInt(wardNumber, 10) : void 0
      );
      sendSuccess(res, collectors, "Collectors retrieved successfully");
    } catch (err) {
      sendError(res, err.message, 500, "FETCH_COLLECTORS_FAILED");
    }
  }
  async getMyProfile(req, res) {
    try {
      if (!req.user) {
        sendError(res, "Authentication required", 401, "UNAUTHORIZED");
        return;
      }
      const profile = await collectorService.getCollectorProfileByUserId(req.user.id);
      sendSuccess(res, profile, "Collector profile retrieved");
    } catch (err) {
      sendError(res, err.message, 500, "FETCH_PROFILE_FAILED");
    }
  }
  async getTasks(req, res) {
    try {
      if (!req.user || req.user.role !== "COLLECTOR" && req.user.role !== "ADMIN") {
        sendError(res, "Access restricted to field waste collectors.", 403, "FORBIDDEN");
        return;
      }
      const { group } = req.query;
      const tasks = await collectorService.getAssignedTasks(req.user, group);
      sendSuccess(res, tasks, "Tasks retrieved successfully");
    } catch (err) {
      sendError(res, err.message, 500, "FETCH_TASKS_FAILED");
    }
  }
  async acceptTask(req, res) {
    try {
      if (!req.user || req.user.role !== "COLLECTOR") {
        sendError(res, "Only collectors can accept collection tasks.", 403, "FORBIDDEN");
        return;
      }
      const report = await collectorService.acceptTask(req.params.id, req.user);
      sendSuccess(res, report, "Task accepted");
    } catch (err) {
      sendError(res, err.message, 400, "ACCEPT_TASK_FAILED");
    }
  }
  async startRoute(req, res) {
    try {
      if (!req.user || req.user.role !== "COLLECTOR") {
        sendError(res, "Only collectors can start collection dispatch.", 403, "FORBIDDEN");
        return;
      }
      const report = await collectorService.startEnRoute(req.params.id, req.user);
      sendSuccess(res, report, "Dispatch started - en route to location");
    } catch (err) {
      sendError(res, err.message, 400, "START_ROUTE_FAILED");
    }
  }
  async completeTask(req, res) {
    try {
      if (!req.user || req.user.role !== "COLLECTOR") {
        sendError(res, "Only collectors can mark collection completed.", 403, "FORBIDDEN");
        return;
      }
      const { proofImageUrl, remarks, collectedWeightKg } = req.body;
      const report = await collectorService.submitCollectionProof(req.params.id, req.user, {
        proofImageUrl,
        remarks,
        collectedWeightKg: collectedWeightKg ? parseFloat(collectedWeightKg) : void 0
      });
      sendSuccess(res, report, "Waste pickup successfully completed and verified");
    } catch (err) {
      sendError(res, err.message, 400, "COMPLETE_TASK_FAILED");
    }
  }
  async updateLocation(req, res) {
    try {
      if (!req.user || req.user.role !== "COLLECTOR") {
        sendError(res, "Only collectors can update location.", 403, "FORBIDDEN");
        return;
      }
      const { latitude, longitude } = req.body;
      if (typeof latitude !== "number" || typeof longitude !== "number") {
        sendError(res, "Valid coordinates are required.", 400, "VALIDATION_ERROR");
        return;
      }
      const updated = await collectorService.updateLiveLocation(req.user, { latitude, longitude });
      sendSuccess(res, updated, "Collector location updated");
    } catch (err) {
      sendError(res, err.message, 400, "UPDATE_LOCATION_FAILED");
    }
  }
};
var collectorController = new CollectorController();

// server/src/routes/collectorRoutes.ts
var router3 = (0, import_express3.Router)();
router3.get(
  "/",
  authenticateToken,
  requireRoles("ADMIN", "COLLECTOR"),
  (req, res) => collectorController.getAll(req, res)
);
router3.get(
  "/me/profile",
  authenticateToken,
  requireRoles("COLLECTOR"),
  (req, res) => collectorController.getMyProfile(req, res)
);
router3.get(
  "/tasks",
  authenticateToken,
  requireRoles("COLLECTOR", "ADMIN"),
  (req, res) => collectorController.getTasks(req, res)
);
router3.post(
  "/tasks/:id/accept",
  authenticateToken,
  requireRoles("COLLECTOR"),
  (req, res) => collectorController.acceptTask(req, res)
);
router3.post(
  "/tasks/:id/start",
  authenticateToken,
  requireRoles("COLLECTOR"),
  (req, res) => collectorController.startRoute(req, res)
);
router3.post(
  "/tasks/:id/complete",
  authenticateToken,
  requireRoles("COLLECTOR"),
  (req, res) => collectorController.completeTask(req, res)
);
router3.post(
  "/location",
  authenticateToken,
  requireRoles("COLLECTOR"),
  (req, res) => collectorController.updateLocation(req, res)
);
var collectorRoutes_default = router3;

// server/src/routes/rewardRoutes.ts
var import_express4 = require("express");

// server/src/controllers/RewardController.ts
var RewardController = class {
  async getSummary(req, res) {
    try {
      if (!req.user) {
        sendError(res, "Authentication required", 401, "UNAUTHORIZED");
        return;
      }
      const summary = await rewardService.getUserRewardSummary(req.user.id);
      sendSuccess(res, summary, "Reward summary retrieved");
    } catch (err) {
      sendError(res, err.message, 500, "FETCH_REWARDS_FAILED");
    }
  }
  async redeem(req, res) {
    try {
      if (!req.user) {
        sendError(res, "Authentication required", 401, "UNAUTHORIZED");
        return;
      }
      const { rewardItemId } = req.body;
      if (!rewardItemId) {
        sendError(res, "rewardItemId is required.", 400, "VALIDATION_ERROR");
        return;
      }
      const result = await rewardService.redeemReward(req.user.id, rewardItemId);
      sendSuccess(res, result, "Reward redeemed successfully");
    } catch (err) {
      sendError(res, err.message, 400, "REDEEM_FAILED");
    }
  }
};
var rewardController = new RewardController();

// server/src/routes/rewardRoutes.ts
var router4 = (0, import_express4.Router)();
router4.get("/", authenticateToken, (req, res) => rewardController.getSummary(req, res));
router4.post("/redeem", authenticateToken, (req, res) => rewardController.redeem(req, res));
var rewardRoutes_default = router4;

// server/src/routes/notificationRoutes.ts
var import_express5 = require("express");

// server/src/controllers/NotificationController.ts
var NotificationController = class {
  async getAll(req, res) {
    try {
      if (!req.user) {
        sendError(res, "Authentication required", 401, "UNAUTHORIZED");
        return;
      }
      const notifs = await notificationService.getUserNotifications(req.user.id);
      sendSuccess(res, notifs, "Notifications retrieved");
    } catch (err) {
      sendError(res, err.message, 500, "FETCH_NOTIFICATIONS_FAILED");
    }
  }
  async markAsRead(req, res) {
    try {
      if (!req.user) {
        sendError(res, "Authentication required", 401, "UNAUTHORIZED");
        return;
      }
      await notificationService.markAsRead(req.params.id, req.user.id);
      sendSuccess(res, { read: true }, "Marked as read");
    } catch (err) {
      sendError(res, err.message, 400, "MARK_READ_FAILED");
    }
  }
  async markAllRead(req, res) {
    try {
      if (!req.user) {
        sendError(res, "Authentication required", 401, "UNAUTHORIZED");
        return;
      }
      const count = await notificationService.markAllAsRead(req.user.id);
      sendSuccess(res, { count }, "All marked as read");
    } catch (err) {
      sendError(res, err.message, 500, "MARK_ALL_READ_FAILED");
    }
  }
};
var notificationController = new NotificationController();

// server/src/routes/notificationRoutes.ts
var router5 = (0, import_express5.Router)();
router5.get("/", authenticateToken, (req, res) => notificationController.getAll(req, res));
router5.patch("/:id/read", authenticateToken, (req, res) => notificationController.markAsRead(req, res));
router5.post("/read-all", authenticateToken, (req, res) => notificationController.markAllRead(req, res));
var notificationRoutes_default = router5;

// server/src/routes/adminRoutes.ts
var import_express6 = require("express");

// server/src/services/AdminService.ts
var AdminService = class {
  constructor(reportRepo = reportRepository, collectorRepo = collectorRepository, userRepo = userRepository) {
    this.reportRepo = reportRepo;
    this.collectorRepo = collectorRepo;
    this.userRepo = userRepo;
    this.systemSettings = {
      baseReportPoints: 10,
      recyclingBonusPoints: 10,
      highQualityBonusPoints: 5,
      municipalityName: "Kathmandu Metropolitan Waste Authority",
      contactEmail: "sanitation@kathmandu.gov.np",
      hotlinePhone: "1180 (Toll Free Kathmandu Civic Helpline)"
    };
  }
  async getAnalytics() {
    const reportStats = await this.reportRepo.getAnalyticsSummary();
    const collectors = await this.collectorRepo.getAll();
    const citizens = await this.userRepo.getAll({ role: "CITIZEN" });
    const totalActiveCollectors = collectors.filter((c) => c.status !== "OFF_DUTY").length;
    const resolvedCount = reportStats.completed;
    const totalCount = reportStats.totalReports || 1;
    const collectionRatePercent = Math.round(resolvedCount / totalCount * 100);
    return {
      overview: {
        totalReports: reportStats.totalReports,
        pendingReports: reportStats.submitted + reportStats.underReview,
        verifiedReports: reportStats.verified,
        assignedReports: reportStats.assigned,
        inProgressReports: reportStats.inProgress,
        completedPickups: reportStats.completed,
        rejectedReports: reportStats.rejected,
        activeCollectors: totalActiveCollectors,
        totalCitizens: citizens.length,
        collectionRatePercent
      },
      categoryDistribution: reportStats.categoryCounts,
      wardDistribution: reportStats.wardCounts,
      collectors: collectors.map((c) => ({
        id: c.id,
        name: c.name,
        phone: c.phone,
        vehicleNumber: c.vehicleNumber,
        vehicleType: c.vehicleType,
        assignedZone: c.assignedZone,
        wardNumber: c.wardNumber,
        status: c.status,
        currentLocation: c.currentLocation,
        completedPickupsCount: c.completedPickupsCount,
        rating: c.rating
      })),
      categories: SEED_CATEGORIES,
      settings: this.systemSettings
    };
  }
  async getSystemSettings() {
    return { ...this.systemSettings };
  }
  async updateSystemSettings(updates) {
    this.systemSettings = {
      ...this.systemSettings,
      ...updates
    };
    return { ...this.systemSettings };
  }
};
var adminService = new AdminService();

// server/src/controllers/AdminController.ts
var AdminController = class {
  async getAnalytics(req, res) {
    try {
      if (!req.user || req.user.role !== "ADMIN") {
        sendError(res, "Access denied. Municipal Admin only.", 403, "FORBIDDEN");
        return;
      }
      const analytics = await adminService.getAnalytics();
      sendSuccess(res, analytics, "Analytics data retrieved");
    } catch (err) {
      sendError(res, err.message, 500, "FETCH_ANALYTICS_FAILED");
    }
  }
  async getSettings(req, res) {
    try {
      const settings = await adminService.getSystemSettings();
      sendSuccess(res, settings, "System settings retrieved");
    } catch (err) {
      sendError(res, err.message, 500, "FETCH_SETTINGS_FAILED");
    }
  }
  async updateSettings(req, res) {
    try {
      if (!req.user || req.user.role !== "ADMIN") {
        sendError(res, "Only municipal administrators can update system settings.", 403, "FORBIDDEN");
        return;
      }
      const settings = await adminService.updateSystemSettings(req.body);
      sendSuccess(res, settings, "System settings updated");
    } catch (err) {
      sendError(res, err.message, 400, "UPDATE_SETTINGS_FAILED");
    }
  }
};
var adminController = new AdminController();

// server/src/routes/adminRoutes.ts
var router6 = (0, import_express6.Router)();
router6.get(
  "/analytics",
  authenticateToken,
  requireRoles("ADMIN"),
  (req, res) => adminController.getAnalytics(req, res)
);
router6.get(
  "/settings",
  authenticateToken,
  (req, res) => adminController.getSettings(req, res)
);
router6.patch(
  "/settings",
  authenticateToken,
  requireRoles("ADMIN"),
  (req, res) => adminController.updateSettings(req, res)
);
var adminRoutes_default = router6;

// server/src/routes/index.ts
var apiRouter = (0, import_express7.Router)();
apiRouter.use("/auth", authRoutes_default);
apiRouter.use("/reports", reportRoutes_default);
apiRouter.use("/collectors", collectorRoutes_default);
apiRouter.use("/rewards", rewardRoutes_default);
apiRouter.use("/notifications", notificationRoutes_default);
apiRouter.use("/admin", adminRoutes_default);
apiRouter.get("/health", (req, res) => {
  res.json({
    status: "online",
    platform: "Eco Nepal Smart Waste Management Platform",
    version: "1.0.0",
    timestamp: (/* @__PURE__ */ new Date()).toISOString()
  });
});
var routes_default = apiRouter;

// server/src/utils/logger.ts
var logger = {
  info: (msg, meta) => {
    console.log(`[INFO] [${(/* @__PURE__ */ new Date()).toISOString()}] ${msg}`, meta !== void 0 ? meta : "");
  },
  warn: (msg, meta) => {
    console.warn(`[WARN] [${(/* @__PURE__ */ new Date()).toISOString()}] ${msg}`, meta !== void 0 ? meta : "");
  },
  error: (msg, error) => {
    console.error(`[ERROR] [${(/* @__PURE__ */ new Date()).toISOString()}] ${msg}`, error !== void 0 ? error : "");
  },
  debug: (msg, meta) => {
    if (process.env.NODE_ENV !== "production") {
      console.log(`[DEBUG] [${(/* @__PURE__ */ new Date()).toISOString()}] ${msg}`, meta !== void 0 ? meta : "");
    }
  }
};

// server/src/middleware/errorHandler.ts
function errorHandler(err, req, res, next) {
  logger.error(`Unhandled error at ${req.method} ${req.url}:`, err?.message || err);
  const statusCode = err.status || err.statusCode || 500;
  const message = err.message || "An internal civic platform error occurred.";
  const errorCode = err.errorCode || "INTERNAL_SERVER_ERROR";
  res.status(statusCode).json({
    success: false,
    message,
    errorCode
  });
}

// server.ts
async function startServer() {
  const app = (0, import_express8.default)();
  const PORT = 3e3;
  app.use((0, import_cors.default)());
  app.use(import_express8.default.json({ limit: "20mb" }));
  app.use(import_express8.default.urlencoded({ extended: true, limit: "20mb" }));
  app.use("/api", routes_default);
  app.use(errorHandler);
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express8.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[ECO NEPAL] Civic Platform running on port ${PORT}`);
  });
}
startServer().catch((err) => {
  console.error("[ECO NEPAL] Failed to start server:", err);
});
//# sourceMappingURL=server.cjs.map
