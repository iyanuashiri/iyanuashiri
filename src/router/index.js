import Home from '../views/Home.vue'
import Projects from '../views/Projects.vue'
import BuildNote from '../views/BuildNote.vue'
import Writing from '../views/Writing.vue'
import Speaking from '../views/Speaking.vue'
import Contact from '../views/Contact.vue'

export const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/projects', name: 'Projects', component: Projects },
  { path: '/projects/downloadsense', name: 'BuildNoteDownloadSense', component: BuildNote, props: { slug: 'downloadsense' } },
  { path: '/projects/chaperone', name: 'BuildNoteChaperone', component: BuildNote, props: { slug: 'chaperone' } },
  { path: '/writing', name: 'Writing', component: Writing },
  { path: '/speaking', name: 'Speaking', component: Speaking },
  { path: '/contact', name: 'Contact', component: Contact },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]
