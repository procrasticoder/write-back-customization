define(["qlik", "./validation-check"], function (qlik, validation) {
  return {
    initialProperties: {
      objectSheetID: "",
    },
    support: {
      snapshot: true,
      export: true,
      exportData: false,
    },
    paint: async function ($element, layout) {
      console.log(layout);
      //variable definitions
      var app = qlik.currApp(this);
      var currentSheet = qlik.navigation.getCurrentSheetId();
      const targetDiv = document.querySelector(".qv-object-sn-write-table");

      //adding current sheet for the first time to check if the object renders in the same sheet or not
      if (!layout.objectSheetID.length) {
        var me = this;
        this.backendApi.getProperties().then(function (reply) {
          reply.objectSheetID = qlik.navigation.getCurrentSheetId().sheetId;
          me.backendApi.setProperties(reply);
        });
      }

      // Create a mutation observer callback function
      const mutationCallback = (mutationsList, observer) => {
        validation.validationChecks(app, layout);
        if (
          layout.objectSheetID !==
            qlik.navigation.getCurrentSheetId().sheetId &&
          qlik.navigation.getCurrentSheetId().success
        ) {
          observer.disconnect();
        }
      };

      // Set up the observer options
      const observerOptions = {
        childList: true, // Watch for additions or removals of child elements
        attributes: false, // Watch for changes in attributes
        subtree: true, // Watch for changes in the descendants of the target div
        characterData: false, // Watch for changes in text content
      };

      // Create the MutationObserver instance
      const observer = new MutationObserver(mutationCallback);

      //observer.observe(target, observerOptions);
      observer.observe(targetDiv, observerOptions);
    },
  };
});
