package hu.blackbelt.judo.ui.generator.react;

import com.github.jknack.handlebars.Handlebars;
import com.github.jknack.handlebars.Helper;
import com.github.jknack.handlebars.io.ClassPathTemplateLoader;
import hu.blackbelt.judo.meta.ui.PageContainer;
import hu.blackbelt.judo.meta.ui.PasswordInput;
import hu.blackbelt.judo.meta.ui.UiFactory;
import hu.blackbelt.judo.meta.ui.data.AttributeType;
import hu.blackbelt.judo.meta.ui.data.DataFactory;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * An ESM data field with a password type becomes a UI {@link PasswordInput}. Its widget fragment must exist, mask the
 * value and keep the browser from filling in a saved password. See change: JNG-6481.
 */
class PasswordInputWidgetTest {

    private PasswordInput input;

    @BeforeEach
    void setUp() {
        AttributeType secret = DataFactory.eINSTANCE.createAttributeType();
        secret.setName("secret");
        secret.setDataType(DataFactory.eINSTANCE.createPasswordType());
        input = UiFactory.eINSTANCE.createPasswordInput();
        input.setName("secret");
        input.setLabel("Secret");
        input.setCol(12.0);
        input.setAttributeType(secret);
    }

    private String render() throws IOException {
        Handlebars handlebars = new Handlebars(new ClassPathTemplateLoader("/", ""));
        for (String name : new String[]{"safeName", "firstToUpper"}) {
            handlebars.registerHelper(name, (Helper<Object>) (element, options) -> "Secret");
        }
        handlebars.registerHelper("getXMIID", (Helper<Object>) (element, options) -> "secret-id");
        handlebars.registerHelper("getElementId", (Helper<Object>) (element, options) -> "secret-id");
        handlebars.registerHelper("getTranslationKeyForVisualElement", (Helper<Object>) (element, options) -> "key");
        handlebars.registerHelper("boolValue", (Helper<Object>) (element, options) -> String.valueOf(element));
        handlebars.registerHelper("calculateSize", (Helper<PasswordInput>) (element, options) -> UiWidgetHelper.calculateSize(element));
        // referenced only by the custom implementation branch, but resolved when the template is compiled
        handlebars.registerHelper("attributeBasedComponentProxyFilters", (Helper<Object>) (element, options) -> "");
        handlebars.registerHelper("getAnnotationNamesForElement", (Helper<Object>) (element, options) -> List.of());
        handlebars.registerHelper("shouldElementHaveAutoFocus", (Helper<Object>) (element, options) -> null);
        handlebars.registerHelper("hasTooltipText", (Helper<Object>) (element, options) -> null);
        handlebars.registerHelper("neq", (left, options) ->
                left.equals(options.param(0)) ? options.inverse() : options.fn());
        return handlebars.compile(UiWidgetHelper.getWidgetTemplate(input)).apply(Map.of("child", input));
    }

    @Test
    void rendersMaskedInputWithoutSavedPassword() throws IOException {
        String output = render();

        assertTrue(output.contains("<DebouncedTextField"), output);
        assertTrue(output.contains("type=\"password\""), output);
        assertTrue(output.contains("autoComplete=\"new-password\""), output);
        assertTrue(output.contains("storeDiff('secret', value)"), output);
        assertFalse(output.contains("Hidden"), output);
    }

    @Test
    void appliesHiddenBy() throws IOException {
        AttributeType hiddenBy = DataFactory.eINSTANCE.createAttributeType();
        hiddenBy.setName("isNotAdmin");
        input.setHiddenBy(hiddenBy);

        assertTrue(render().trim().startsWith("{ (actions?.isSecretHidden ? !actions?.isSecretHidden(data, editMode) : !data.isNotAdmin) &&"));
    }

    @Test
    void containerWithPasswordInputImportsItsComponents() {
        PageContainer container = UiFactory.eINSTANCE.createPageContainer();
        assertFalse(UiPageContainerHelper.containerHasDebouncedTextField(container));

        container.getChildren().add(input);

        assertTrue(UiPageContainerHelper.containerHasDebouncedTextField(container));
        assertTrue(UiImportHelper.getMaterialImportsForPageContainer(container).contains("InputAdornment"));
    }
}
