const fs = require('fs');

function patchFile(file) {
  let code = fs.readFileSync(file, 'utf8');
  
  // React.createElement("script" ... ) minified as something like t.createElement("script" ... )
  // We want to replace it so it returns null if window is defined.
  // The exact pattern from the console output is:
  // rn t.createElement("script",{...w,suppressHydrationWarning:!0
  // or return e.createElement("script" ...
  code = code.replace(
    /return ([a-zA-Z0-9_]+)\.createElement\("script",/g,
    'return typeof window !== "undefined" ? null : $1.createElement("script",'
  );

  fs.writeFileSync(file, code);
  console.log('Patched', file);
}

patchFile('node_modules/next-themes/dist/index.js');
patchFile('node_modules/next-themes/dist/index.mjs');
