package hu.blackbelt.judo.ui.generator.react;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;

import static org.junit.jupiter.api.Assertions.assertTrue;

class SelectionResetTemplateTest {

    @Test
    void lazyTableKeepsTheSelectionWhenClearFails() throws IOException {
        assertTrue(read("/actor/src/components/table/LazyTable.tsx.hbs").contains("if (cleared !== false) {"));
    }

    @ParameterizedTest
    @ValueSource(strings = {"BulkRemoveAction", "BulkDeleteAction", "BulkCallOperationAction"})
    void bulkActionsHandTheFailedRowsToTheTable(String action) throws IOException {
        String template = read("/actor/src/pages/actions/" + action + ".fragment.hbs").replaceAll("\\s+", " ");
        assertTrue(template.contains("onClose: async (needsRefresh, failed) => { if (needsRefresh) {"), template);
        assertTrue(template.contains("data: [], failed, });"), template);
    }

    /** Only a failed `set…` counts as a failed Clear; a failed refresh after it does not. */
    @Test
    void lazyClearIsDoneOnceTheRelationIsSet() throws IOException {
        String action = read("/actor/src/pages/actions/ClearAction.fragment.hbs");

        int set = action.indexOf("(owner.current, []);");
        int cleared = action.indexOf("cleared = true;");
        int refresh = action.indexOf("await refresh();");
        assertTrue(set > 0 && set < cleared && cleared < refresh, action);
        assertTrue(action.contains("return cleared;"), action);
    }

    private static String read(String resource) throws IOException {
        try (InputStream input = SelectionResetTemplateTest.class.getResourceAsStream(resource)) {
            return new String(input.readAllBytes(), StandardCharsets.UTF_8);
        }
    }
}
