package hu.blackbelt.judo.ui.generator.react;

import com.github.jknack.handlebars.Handlebars;
import com.github.jknack.handlebars.Helper;
import com.github.jknack.handlebars.io.ClassPathTemplateLoader;
import hu.blackbelt.judo.meta.ui.Icon;
import hu.blackbelt.judo.meta.ui.IconImage;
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
 * An ESM Icon placed in a form becomes a UI {@link IconImage}. Its widget fragment must exist and render the icon.
 * See change: JNG-6480.
 */
class IconImageWidgetTest {

    private IconImage iconImage;

    @BeforeEach
    void setUp() {
        iconImage = UiFactory.eINSTANCE.createIconImage();
        iconImage.setName("warningIcon");
        iconImage.setCol(3.0);
    }

    private String render() throws IOException {
        Handlebars handlebars = new Handlebars(new ClassPathTemplateLoader("/", ""));
        handlebars.registerHelper("safeName", (Helper<Object>) (element, options) -> "WarningIcon");
        handlebars.registerHelper("getXMIID", (Helper<Object>) (element, options) -> "icon-id");
        handlebars.registerHelper("calculateSize", (Helper<IconImage>) (element, options) -> UiWidgetHelper.calculateSize(element));
        handlebars.registerHelper("getCustomizationComponentInterfaceKey", (Helper<Object>) (element, options) -> "ICON_KEY");
        handlebars.registerHelper("getAnnotationNamesForElement", (Helper<Object>) (element, options) -> List.of());
        handlebars.registerHelper("neq", (left, options) ->
                left.equals(options.param(0)) ? options.inverse() : options.fn());
        return handlebars.compile(UiWidgetHelper.getWidgetTemplate(iconImage)).apply(Map.of("child", iconImage));
    }

    private void setIcon(String iconName) {
        Icon icon = UiFactory.eINSTANCE.createIcon();
        icon.setIconName(iconName);
        iconImage.setIcon(icon);
    }

    @Test
    void rendersModeledIconWithSizeAndTestId() throws IOException {
        setIcon("alert");

        String output = render();

        assertTrue(output.contains("<MdiIcon path=\"alert\" />"), output);
        assertTrue(output.contains("data-testid=\"icon-id\""), output);
        assertTrue(output.contains("md: 3.0"), output);
        assertFalse(output.contains("Hidden"), output);
    }

    @Test
    void appliesHiddenBy() throws IOException {
        setIcon("alert");
        AttributeType hiddenBy = DataFactory.eINSTANCE.createAttributeType();
        hiddenBy.setName("isNotAdmin");
        iconImage.setHiddenBy(hiddenBy);

        String output = render().trim();

        assertTrue(output.startsWith("{ (actions?.isWarningIconHidden ? !actions?.isWarningIconHidden(data, editMode) : !data.isNotAdmin) &&"), output);
        assertTrue(output.endsWith("}"), output);
    }

    @Test
    void rendersNoIconWhenNoneIsModeled() throws IOException {
        assertFalse(render().contains("<MdiIcon"));
    }

    @Test
    void wrapsIconInSubTheme() throws IOException {
        setIcon("alert");
        iconImage.setSubTheme("dark");

        assertWrapped(render(), "<SubThemeWrapper subTheme=\"dark\"", "</SubThemeWrapper>");
    }

    @Test
    void wrapsIconInComponentProxyWhenCustom() throws IOException {
        setIcon("alert");
        iconImage.setCustomImplementation(true);

        String output = render();

        assertWrapped(output, "<ComponentProxy", "</ComponentProxy>");
        assertTrue(output.contains("(component=${ICON_KEY})"), output);
    }

    private static void assertWrapped(String output, String open, String close) {
        int icon = output.indexOf("<MdiIcon path=\"alert\" />");
        assertTrue(output.contains(open) && output.indexOf(open) < icon && icon < output.indexOf(close), output);
    }
}
