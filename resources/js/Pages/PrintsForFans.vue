<template>
  <div class="prints-for-fans">
    <div class="headline">
      Have one to support to be part of my journey
    </div>

    <div class="artworks">
      <!-- Placeholder artwork gallery -->
      <div class="art-card" v-for="i in 6" :key="i">
        <img :src="`https://via.placeholder.com/300x300?text=Art+${i}`" alt="Art" />
        <h3>Artwork Title {{ i }}</h3>
        <p>Price: $100</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "PrintsForFans",
};
</script>

<style scoped>
.prints-for-fans {
  padding: 2rem;
  background-color: white;
  color: #222;
  text-align: center;
}

.headline {
  font-family: 'Brush Script MT', cursive;
  font-size: 2.8rem;
  margin-bottom: 2rem;
  color: #333;
}

.artworks {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 2rem;
  justify-items: center;
}

.art-card {
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 1rem;
  background-color: #f9f9f9;
  width: 100%;
  max-width: 300px;
}

.art-card img {
  width: 100%;
  height: auto;
  border-radius: 4px;
}

.art-card h3 {
  margin: 1rem 0 0.5rem;
}

.art-card p {
  color: #666;
}
</style>
