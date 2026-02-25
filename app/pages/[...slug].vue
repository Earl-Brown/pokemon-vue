<script setup>
/*
  This is a catch-all route that handles all 404/file-not-found scenarios
*/
import { useRouter } from 'vue-router';
useRouter().push('/')
</script>
