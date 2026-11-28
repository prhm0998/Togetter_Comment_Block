import { waitElement } from "@1natsu/wait-element";

import CommentReload from "@/components/external/CommentReload.vue";

export default function () {
  const ctx = useContentScriptContext();
  const findReloadButton = () => {
    return waitElement<HTMLButtonElement>(".ek6gspb4, .ek6gspb5");
  };

  const findSocialFooter = () => {
    return waitElement("footer.fixed_social_footer > .right");
  };

  const triggerClickEvent = async () => {
    const reloadButton = await findReloadButton();
    reloadButton.click();
  };

  const mountCommentReloadButton = (el: Element) => {
    let appInstance: ReturnType<typeof createApp> | null = null;

    const ui = createIntegratedUi(ctx, {
      position: "inline",
      anchor: el,
      append: "last",
      onMount: (container) => {
        appInstance = createApp(CommentReload, {
          onClick: triggerClickEvent,
        });
        appInstance.mount(container);
        return appInstance;
      },
      onRemove: (app) => {
        if (app) {
          app.unmount();
        }
      },
    });

    ui.mount();
    return appInstance;
  };

  onMounted(async () => {
    const footerCollection = await findSocialFooter();
    mountCommentReloadButton(footerCollection);
  });
}
