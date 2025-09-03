/**
 * @name ActivityPanelTheme
 * @author mattie078
 * @description Adds your current Discord theme to the ActivityPanel
 * @version 0.0.1
 * @authorId 96994941414170624
 * @source https://github.com/mattie078/BetterDiscordAddons
 */

module.exports = class ActivityPanelTheme {
    start() {
        this.classes = BdApi.Webpack.getModule(m => m?.activityPanel);
        if (!this.classes?.activityPanel) {
            console.error("ActivityPanelTheme: Could not find activityPanel class");
            return;
        }

        this.css = `
            .${this.classes.activityPanel} {
                background: unset;
            }
        `;

        BdApi.DOM.addStyle("ActivityPanelTheme", this.css);
    }

    stop() {
        BdApi.DOM.removeStyle("ActivityPanelTheme");
    }
}
