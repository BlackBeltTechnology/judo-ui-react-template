package hu.blackbelt.judo.ui.generator.react;

import com.github.jknack.handlebars.Handlebars;
import com.github.jknack.handlebars.io.ClassPathTemplateLoader;
import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * The generated React actor frontend must not need global tooling: no {@code setup-node-env.sh}, a README that
 * drives every command through the project's {@code pnpmw}, and no {@code packageManager} switch in package.json.
 * See change: project-local-toolchain (TP-62).
 */
class ActorToolchainTemplatesTest {

    private static final String NODE_VERSION = "24.13.1";
    private static final String PNPM_VERSION = "10.15.0";

    private static String resource(String path) throws IOException {
        try (InputStream in = ActorToolchainTemplatesTest.class.getResourceAsStream("/" + path)) {
            assertNotNull(in, "missing classpath resource: " + path);
            return new String(in.readAllBytes(), StandardCharsets.UTF_8);
        }
    }

    private static String render(String templateName) throws IOException {
        Handlebars handlebars = new Handlebars(new ClassPathTemplateLoader("/", ""));
        Map<String, Object> actor = new HashMap<>();
        actor.put("simpleName", "Admin");
        Map<String, Object> application = new HashMap<>();
        application.put("modelName", "Shop");
        application.put("actor", actor);
        Map<String, Object> context = new HashMap<>();
        context.put("application", application);
        context.put("nodeVersion", NODE_VERSION);
        context.put("pnpmVersion", PNPM_VERSION);
        return handlebars.compile(templateName).apply(context);
    }

    @Test
    void registryHasNoGlobalInstaller() throws IOException {
        String registry = resource("ui-react.yaml");

        assertFalse(registry.contains("setup-node-env"), "ui-react.yaml must not register setup-node-env.sh");
        assertNull(ActorToolchainTemplatesTest.class.getResource("/actor/setup-node-env.sh.hbs"),
                "actor/setup-node-env.sh.hbs must be deleted");
    }

    @Test
    void readmeUsesProjectLocalPnpmw() throws IOException {
        String readme = render("actor/README.md.hbs");

        assertTrue(readme.contains("./pnpmw -C"), "setup must show the root wrapper invocation");
        assertTrue(readme.contains(PNPM_VERSION), "README must name the pnpm version");
        assertTrue(readme.contains(NODE_VERSION), "README must name the Node.js version");
        assertFalse(readme.contains("{{"), "no unresolved placeholders");

        for (String command : List.of("pnpmw run dev", "pnpmw run build:reckless", "pnpmw run build",
                "pnpmw run test:dev", "pnpmw run test", "pnpmw run preview", "pnpmw run build:ci")) {
            assertTrue(readme.contains(command), "README must contain `" + command + "`");
        }

        // no bare pnpm invocation anywhere (the pnpm.io link in the technology list is not a command)
        assertFalse(Pattern.compile("(?<![\\w./-])pnpm\\s+(run|install|i|exec|dlx|add|-C)\\b").matcher(readme).find(),
                "every pnpm command must be written as pnpmw");
    }

    @Test
    void readmeHasNoGlobalInstallSteps() throws IOException {
        String readme = render("actor/README.md.hbs");

        for (String forbidden : List.of("setup-node-env", "curl", "nvm install", "npm i -g", "npm install -g")) {
            assertFalse(readme.contains(forbidden), "README must not contain `" + forbidden + "`");
        }
    }

    @Test
    void nvmrcStaysNodeVersion() throws IOException {
        assertEquals("v" + NODE_VERSION, render("actor/.nvmrc.hbs").trim());
    }

    @Test
    void packageJsonHasNoPackageManagerField() throws IOException {
        assertFalse(resource("actor/package.json.hbs").contains("packageManager"),
                "packageManager would make Maven-run pnpm self-switch versions");
    }
}
