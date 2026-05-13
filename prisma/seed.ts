import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.hero.deleteMany();
  await prisma.announcement.deleteMany();
  await prisma.scheduleSession.deleteMany();
  await prisma.member.deleteMany();
  await prisma.galleryPhoto.deleteMany();

  await prisma.hero.create({
    data: {
      imageUrl: "/images/hero-court.jpg",
      line1En: "GOOD GAMES.",
      line2En: "BAD JOKES.",
      subEn: "Sydney based. Friends first.",
      sub2En: "Pickleball always.",
      badgeEn: "DINKS, DRINKS & CHAOS",
      line1Vi: "CHƠI ĐỈNH.",
      line2Vi: "JOKE DỞ.",
      subVi: "Gốc Sydney. Bạn bè là trên hết.",
      sub2Vi: "Pickleball mãi mãi.",
      badgeVi: "DINK, NHẬU & LOẠN",
    },
  });

  await prisma.announcement.createMany({
    data: [
      {
        tagEn: "NEW",
        tagVi: "MỚI",
        icon: "👕",
        titleEn: "Club T-Shirt Pre-order Open!",
        titleVi: "Đặt trước áo CLB!",
        bodyEn: "Order by 25 May",
        bodyVi: "Đặt trước ngày 25/5",
        ctaEn: "More info →",
        ctaVi: "Xem thêm →",
        imageSrc: "/images/tshirt.jpg",
        imageAlt: "Club T-Shirt",
        order: 0,
      },
      {
        icon: "🏆",
        titleEn: "Monthly Ladder May 2025",
        titleVi: "Bảng xếp hạng tháng 5/2025",
        bodyEn: "Let's get competitive! Check the latest ranking here →",
        bodyVi: "Cùng tranh tài nào! Xem bảng xếp hạng mới nhất tại đây →",
        order: 1,
      },
      {
        icon: "📅",
        titleEn: "Next Social Hit",
        titleVi: "Đi ăn sau trận",
        bodyEn: "Post-game dinner at Burwood Chinatown – Sat, 24 May",
        bodyVi: "Ăn tối tại Burwood Chinatown – Thứ 7, 24/5",
        imageSrc: "/images/food.jpg",
        imageAlt: "Social dinner food",
        order: 2,
      },
      {
        icon: "📷",
        titleEn: "Photos from Sat Session",
        titleVi: "Ảnh buổi đánh Thứ 7",
        bodyEn: "New photos uploaded!",
        bodyVi: "Đã upload ảnh mới!",
        ctaEn: "View Gallery →",
        ctaVi: "Xem Gallery →",
        imageSrc: "/images/gallery-thumb.jpg",
        imageAlt: "Session photos",
        order: 3,
      },
    ],
  });

  await prisma.scheduleSession.createMany({
    data: [
      {
        dayEn: "SAT",
        dayVi: "T7",
        dayFullEn: "Saturday",
        dayFullVi: "Thứ 7",
        titleEn: "Saturday Morning",
        titleVi: "Buổi sáng Thứ 7",
        location: "Ryde",
        timeEn: "8:00 AM – 10:00 AM",
        timeVi: "8:00 SA – 10:00 SA",
        levelEn: "All Levels",
        levelVi: "Mọi trình độ",
        icon: "☀️",
        order: 0,
      },
      {
        dayEn: "THU",
        dayVi: "T5",
        dayFullEn: "Thursday",
        dayFullVi: "Thứ 5",
        titleEn: "Thursday Night",
        titleVi: "Tối Thứ 5",
        location: "Sydney Olympic Park",
        timeEn: "7:00 PM – 9:30 PM",
        timeVi: "7:00 CH – 9:30 CH",
        levelEn: "Intermediate+",
        levelVi: "Trung cấp trở lên",
        icon: "🌙",
        order: 1,
      },
      {
        dayEn: "SUN",
        dayVi: "CN",
        dayFullEn: "Sunday",
        dayFullVi: "Chủ Nhật",
        titleEn: "Sunday Funday",
        titleVi: "Chủ Nhật Vui Vẻ",
        location: "Wentworth Point",
        timeEn: "4:00 PM – 6:00 PM",
        timeVi: "4:00 CH – 6:00 CH",
        levelEn: "All Levels",
        levelVi: "Mọi trình độ",
        icon: "✨",
        order: 2,
      },
    ],
  });

  await prisma.member.createMany({
    data: [
      { nicknameEn: "DINK LORD", nicknameVi: "VUA DINK", descEn: "King of the soft game", descVi: "Chuyên gia đánh nhẹ", emoji: "😎", hat: "🧢", order: 0 },
      { nicknameEn: "NET QUEEN", nicknameVi: "NỮ HOÀNG LƯỚI", descEn: "Lives at the kitchen", descVi: "Sống ở kitchen", emoji: "😍", hat: "🎩", order: 1 },
      { nicknameEn: "SPIN DOCTOR", nicknameVi: "BÁC SĨ XOÁY", descEn: "Adds spin to everything", descVi: "Xoáy mọi thứ", emoji: "🤓", hat: "🪖", order: 2 },
      { nicknameEn: "LOB GOBLIN", nicknameVi: "QUỶ LOB", descEn: "Up high and in your face", descVi: "Đánh cao vút vào mặt", emoji: "😤", hat: "🧢", order: 3 },
      { nicknameEn: "KITCHEN BOSS", nicknameVi: "ÔNG TRÙM BẾP", descEn: "Controls the kitchen", descVi: "Kiểm soát kitchen", emoji: "😏", hat: "🎓", order: 4 },
      { nicknameEn: "LATE AGAIN", nicknameVi: "ĐI MUỘN", descEn: "Always late, still plays", descVi: "Muộn nhưng vẫn đánh", emoji: "😅", hat: "👒", order: 5 },
    ],
  });

  await prisma.galleryPhoto.createMany({
    data: [
      { src: "/images/gallery-1.jpg", altEn: "Group photo on court", altVi: "Ảnh nhóm trên sân", aspect: "wide", order: 0 },
      { src: "/images/gallery-2.jpg", altEn: "Paddle and ball close up", altVi: "Cận cảnh vợt và bóng", aspect: "square", order: 1 },
      { src: "/images/gallery-3.jpg", altEn: "Team dinner", altVi: "Ăn tối cùng nhau", aspect: "square", order: 2 },
      { src: "/images/gallery-4.jpg", altEn: "Player in action", altVi: "Cầu thủ đang thi đấu", aspect: "square", order: 3 },
      { src: "/images/gallery-5.jpg", altEn: "Friends at the club", altVi: "Bạn bè tại CLB", aspect: "square", order: 4 },
    ],
  });

  console.log("Seeded database successfully");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
