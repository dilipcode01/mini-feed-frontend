##  **Overview**

Mini Feed Frontend is a responsive, modern web application that allows users to create posts, interact through likes/dislikes, and engage in conversations via comments. Built with Next.js 14 and TypeScript for optimal performance and developer experience.

##  **Features**

###  **Authentication**
- Simple email-based login (no passwords)
- JWT token management with automatic refresh
- Persistent sessions via localStorage
- Protected route navigation

##  **Setup & Installation**

### **Prerequisites**
- Node.js 18 or higher
- npm or yarn package manager
- Backend API running on `http://localhost:5000`

### **Installation Steps**

1. **Clone and navigate**
   ```bash
   git clone <repository-url>
   cd mini-feed-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   Create `.env.local` file:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```
   
 Application will be available at `http://localhost:3000`

```