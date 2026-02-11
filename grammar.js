/**
 * @file Bruno grammar for tree-sitter
 * @author Michel Boaventura <michel@boaventura.dev>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

export default grammar({
  name: "bruno",

  rules: {
    // TODO: add the actual grammar rules
    source_file: $ => "hello"
  }
});
