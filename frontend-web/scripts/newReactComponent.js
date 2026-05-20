#!/usr/bin/env node
'use strict';

import fs from 'fs';
import path from 'path';

// ---- Validate input ----

const componentRaw = process.argv[2];

if (!componentRaw) {
  const scriptName = path.basename(process.argv[1]);
  console.error(`Usage: node ${scriptName} ComponentName  (e.g.: node ${scriptName} MealReminder)`);
  process.exit(1);
}

// ---- Paths ----

const cwd = process.env.INIT_CWD ?? process.cwd();
const componentPath = path.join(cwd, `${componentRaw}.tsx`);
const testDir = path.join(cwd, '__tests__');
const testPath = path.join(testDir, `${componentRaw}.test.tsx`);

// ---- Templates ----

const COMPONENT_TEMPLATE = `import { twMerge } from 'tailwind-merge';

function ${componentRaw}({ ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const { className, ...rest } = props;

  return (
    <div className={twMerge('', className)} {...rest}>
      ${componentRaw}
    </div>
  );
}

export default ${componentRaw};
`;

const TEST_TEMPLATE = `import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';


import ${componentRaw} from '../${componentRaw}';

async function setup() {
  render(<${componentRaw} />);

  // TODO: adjust selectors
  const element = screen.getByText('example');

  return { element };
}

describe('${componentRaw}', () => {
  it('should fail because it is a scaffolded test', async () => {
    const { element } = await setup();

    expect(false).toBe(true);
  });
});
`;

// ---- Check for existing files ----

for (const filePath of [componentPath, testPath]) {
  if (fs.existsSync(filePath)) {
    console.error(
      `❌ Error: '${path.relative(cwd, filePath)}' already exists. Aborting to avoid overwriting.`,
    );
    process.exit(1);
  }
}

// ---- Write files ----

fs.mkdirSync(testDir, { recursive: true });
fs.writeFileSync(componentPath, COMPONENT_TEMPLATE, 'utf8');
fs.writeFileSync(testPath, TEST_TEMPLATE, 'utf8');

console.log('✅ Scaffolding created:');
console.log(`  - ${path.relative(cwd, componentPath)}`);
console.log(`  - ${path.relative(cwd, testPath)}`);
