import { defineCliConfig } from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: '6ej9y1tf',
    dataset: 'production',
  },
  deployment: { appId: 'q1qerwvgozpqfvd31u27tyrn' },
  // Nama alamat panel admin: https://<studioHost>.sanity.studio
  studioHost: 'gkwt-sumber-makmur',
})
