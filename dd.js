import { Plugin, registerPlugin } from 'enmity/managers/plugins';
import { create } from 'enmity/patcher';
import { getByProps } from 'enmity/metro';

import manifest, { name as plugin_name } from '../manifest.json';

const Patcher = create('WordReplacer');

const WordReplacer: Plugin = {
  ...manifest,

  onStart() {
    // Find the Message component responsible for displaying message content
    const MessageComponent = getByProps('content', 'author');

    if (MessageComponent) {
      Patcher.instead(MessageComponent, 'default', (args, original) => {
        // args[0] is the props of the message component
        const props = args[0];

        if (props && typeof props.content === 'string') {
          let newContent = props.content;

          // Define your words to observe and replace
          const replacements = {
            'pegscz': 'ew',
            '1 of 1': 'ew'
            // Add more word pairs as neededd
          };

          // Replace words in content
          Object.entries(replacements).forEach(([word, replacement]) => {
            const regex = new RegExp(`\\b${word}\\b`, 'gi');
            newContent = newContent.replace(regex, replacement);
          });

          // Override the content prop with the replaced text
          props.content = newContent;
        }

        // Call the original component with modified props
        return original(args);
      });
    }
  },

  onStop() {
    Patcher.unpatchAll();
  }
};

registerPlugin(WordReplacer);
