import type { Preview } from '@storybook/react-vite'
import '../tokens/tokens.css'

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    controls: { expanded: true },
  },
}

export default preview
