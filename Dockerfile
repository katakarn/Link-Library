# ----- Stage 1: Builder -----
# ใช้ Node.js image เวอร์ชั่นเต็มเพื่อทำการ Build
FROM node:18 AS builder

# ตั้งค่า Working Directory ใน Container
WORKDIR /app

# Copy ไฟล์ package.json และ package-lock.json เข้ามาก่อน
COPY package*.json ./

# ติดตั้ง Dependencies ทั้งหมด (รวม devDependencies)
RUN npm install

# Copy โค้ดทั้งหมดเข้ามา
COPY . .

# รันคำสั่ง Build เพื่อแปลง TypeScript เป็น JavaScript
RUN npm run build

# ติดตั้งเฉพาะ Production Dependencies เพื่อให้ node_modules เล็กลง
RUN npm prune --production


# ----- Stage 2: Runner -----
# ใช้ Node.js image เวอร์ชั่นที่เล็กที่สุด (alpine) สำหรับรันจริง
FROM node:18-alpine

WORKDIR /app

# Copy เฉพาะสิ่งที่จำเป็นจาก Stage 'builder' มาเท่านั้น
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/dist ./dist

# บอกให้ Container เปิด Port 3001 รอรับการเชื่อมต่อ
EXPOSE 3001

# คำสั่งที่จะรันเมื่อ Container เริ่มทำงาน
CMD ["node", "dist/main"]