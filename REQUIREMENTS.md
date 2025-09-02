Product Requirements Document (PRD)

Product Name: Farmer-to-Market USSD Platform
Version: MVP 1.0
Date: August 2025

1. Overview

The Farmer-to-Market USSD Platform enables smallholder farmers to connect directly with buyers (retailers, NGOs, food processors) using basic mobile phones via USSD. The system is designed to reduce food loss, ensure fairer market access, and simplify transactions through SMS notifications and M-Pesa payments.

The MVP prioritizes accessibility for farmers and buyers with low digital literacy by offering a USSD-first approach, while advanced users (NGOs, logistics providers) can access a web dashboard for management and reporting.

2. Goals & Objectives (MVP)

Enable farmers to list produce quickly using USSD.

Allow buyers to find and order produce via USSD or dashboard.

Confirm transactions via SMS for trust and transparency.

Support secure payments through M-Pesa API integration.

Provide admin oversight via a lightweight web dashboard.

3. Target Users

Smallholder Farmers – use USSD to sell produce.

Buyers (Retailers, NGOs, Processors) – access produce via USSD or dashboard.

Platform Admins / NGOs – manage users, oversee transactions.

Logistics Providers (Phase 2) – integration planned after MVP.

4. MVP Features
4.1 USSD Menus

Farmer Menu:

Sell Produce (crop type, quantity, location).

View Orders.

Check Payments.

Buyer Menu:

Search Produce (by crop/location).

Place Order.

Confirm Delivery.

4.2 SMS Notifications

Order confirmation (both farmer and buyer).

Payment confirmation.

Delivery updates.

4.3 Payments (M-Pesa API)

Buyer pays via M-Pesa.

Automatic confirmation sent to farmer.

4.4 Web Dashboard (React.js)

User management (farmers/buyers).

Product and order tracking.

Transaction reporting.

5. Technical Requirements
5.1 Architecture (MVP)

Frontend:

USSD via Africa’s Talking.

Web dashboard (React.js).

Backend:

Node.js + Express REST API.

Database:

MySQL (tables for Farmers, Buyers, Products, Orders, Payments).

Integrations:

USSD & SMS: Africa’s Talking.

Payments: M-Pesa Daraja API.

5.2 Non-Functional Requirements

Handle up to 10,000 USSD sessions/day (MVP scale).

Simple menu flows (3–5 steps max per action).

Multi-language support (English & Kiswahili for MVP).

Secure transaction logging.

6. Example USSD User Flow

Farmer Listing Produce:

Dial *123#.

Select “1. Sell Produce”.

Enter crop type: Maize.

Enter quantity: 200kg.

Enter location: Bungoma.

SMS received:
“Your maize (200kg) is listed. Await buyer offers.”

Buyer Ordering Produce:

Dial *123#.

Select “1. Search Produce”.

Enter crop type: Maize.

System shows available options (location & price).

Buyer confirms order → SMS + M-Pesa payment instructions sent.

7. Success Metrics (MVP)

Onboarding: Number of farmers and buyers registered.

Transactions: Volume of produce listed and sold.

Payments: Number of M-Pesa transactions processed.

Engagement: Repeat farmer and buyer usage.

Efficiency: Average time from listing to sale.

8. Risks & Mitigations

USSD Timeouts: Keep menus short; use SMS for confirmations.

Payment Fraud: Use secure M-Pesa API callbacks to confirm funds.

Digital Literacy Gap: Use simple language + local language menus.

Scalability: Use cloud hosting and database indexing.

9. Roadmap (MVP Focus)

Phase 1 (MVP – 6 months)

USSD core flows (farmer listings, buyer search/orders).

SMS notifications.

MySQL backend setup.

M-Pesa payment integration.

Web dashboard (basic user & order management).

Phase 2 (6–12 months)

Logistics provider module (match transport).

Advanced reporting & dashboards.

Expand to more local languages.

Phase 3 (Future)

Extend to mobile app for advanced users.

Introduce AI-powered demand forecasting & pricing optimization.