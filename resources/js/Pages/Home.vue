<template>
  <div class="d-flex flex-column min-vh-100 bg-dark text-white">
    <!-- Navigation -->
    <nav class="container d-flex justify-content-between align-items-center py-4">
      <h1 class="m-0 fs-3 fw-bold">Yishak Art</h1>
      <ul class="nav">
        <li class="nav-item" v-for="link in links" :key="link.label">
          <a
            class="nav-link text-white"
            :href="link.href"
            >{{ link.label }}</a
          >
        </li>
      </ul>
    </nav>

    <!-- Hero Section: Centered fullscreen -->
    <section
      class="d-flex flex-column justify-content-center align-items-center flex-grow-1 text-center px-3"
      style="min-height: calc(100vh - 140px);"
    >
      <h2 class="display-4 fw-bold mb-3">Art That Speaks</h2>
      <p class="lead mb-0">
        Explore the journey through creativity, expression, and emotion.
      </p>
    </section>

    <!-- Footer -->
    <footer
      class="text-center py-3 border-top border-secondary"
      style="font-size: 0.9rem;"
    >
      &copy; 2025 Yishak Art. All rights reserved.
      <br />
      <a
        href="https://www.facebook.com/yishakart"
        class="text-white me-3"
        target="_blank"
        rel="noopener"
        >Facebook</a
      >
      <a
        href="https://www.instagram.com/yishakart"
        class="text-white me-3"
        target="_blank"
        rel="noopener"
        >Instagram</a
      >
      <a
        href="https://www.tiktok.com/@yishakart"
        class="text-white"
        target="_blank"
        rel="noopener"
        >TikTok</a
      >
    </footer>
  </div>
</template>

<script>
export default {
  name: "Home",
  data() {
    return {
      links: [
        { label: "Prints for Fans", href: "/prints" },
        { label: "Limited Editions", href: "/limited" },
        { label: "Originals", href: "/originals" },
        { label: "About", href: "/about" },
        { label: "Contact", href: "/contact" },
      ],
    };
  },
};
</script>

<style scoped>
.nav-link {
  margin-left: 1rem;
  transition: color 0.2s;
}
.nav-link:hover {
  color: #ccc;
}
</style>
