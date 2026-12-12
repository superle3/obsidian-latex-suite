import { EditorView } from "@codemirror/view";
import { Facet, EditorState } from "@codemirror/state";
import { type LatexSuiteCMSettings, processLatexSuiteSettings, DEFAULT_SETTINGS } from "src/settings/settings";
import { Snippet } from "../snippets";
import { sortSnippets } from "../sort";
import { parseSnippets, type RawSnippet, type SnippetVariables } from "../parse";

export const latexSuiteConfig = Facet.define<LatexSuiteCMSettings, LatexSuiteCMSettings>({
    combine: (input) => {
        const settings = input[0] ?? processLatexSuiteSettings(DEFAULT_SETTINGS, {
			snippets: [],
			snippetVariables: {},
			rawConcealMaps: [],
			updateHandlers: [],	
		});
        return settings;
    }
});

export function getLatexSuiteConfig(viewOrState: EditorView | EditorState) {
    const state = viewOrState instanceof EditorView ? viewOrState.state : viewOrState;

    return state.facet(latexSuiteConfig);
}

export function getLatexSuiteConfigExtension(pluginSettings: LatexSuiteCMSettings) {
    return latexSuiteConfig.of(pluginSettings);
}


const snippetFacet = Facet.define<Snippet[], Snippet[]>({
	combine: (input) => {
		return sortSnippets(input.flat())
	}
})

export function addSnippetsExtension(snippets: Snippet[]) {
	return snippetFacet.of(snippets)
}

export function addRawSnippets(snippets: RawSnippet[], snippetVariables: SnippetVariables) {
	const parsedSnippets = parseSnippets(snippets, snippetVariables)
	return snippetFacet.of(parsedSnippets)
}

export function getSnippets(state: EditorState) {
	return state.facet(snippetFacet)
}
