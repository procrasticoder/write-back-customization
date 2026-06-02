define([], function () {
  validationChecks = function (app, layout) {
    console.log("validationChecks rendered...");
    const th = document.querySelectorAll(
      ".qv-object-sn-write-table thead th div div span",
    );

    const tableInput = document.querySelectorAll(
      ".qv-object-sn-write-table tbody input",
    );

    tableInput.forEach((input) => {
      input.type = "number";
    });

    app.variable.getContent("vM0", function (reply) {
      if (th[7].innerHTML != reply.qContent.qString) {
        th[7].innerHTML = reply.qContent.qString;
      }
    });

    app.variable.getContent("vM1", function (reply) {
      if (th[8].innerHTML != reply.qContent.qString) {
        th[8].innerHTML = reply.qContent.qString;
      }
    });

    app.variable.getContent("vM2", function (reply) {
      if (th[9].innerHTML != reply.qContent.qString) {
        th[9].innerHTML = reply.qContent.qString;
      }
    });

    app.variable.getContent("vM3", function (reply) {
      if (th[10].innerHTML != reply.qContent.qString) {
        th[10].innerHTML = reply.qContent.qString;
      }
    });

    app.variable.getContent("vFirstQuater", function (reply) {
      const tbody_tr = document.querySelectorAll(
        ".qv-object-sn-write-table tbody tr",
      );
      if (reply.qContent.qString !== "1") {
        tbody_tr.forEach((tr) => {
          const tr_children = tr.childNodes;
          if (
            tr_children[5].querySelector("span").innerHTML === "Dealer Stock"
          ) {
            tr_children[6].querySelector("input").disabled = true;
            tr_children[7].querySelector("input").disabled = true;
            tr_children[8].querySelector("input").disabled = true;
            tr_children[9].querySelector("input").disabled = true;

            tr_children[6].querySelector("input").style.backgroundColor =
              "#d5d5d5";
            tr_children[7].querySelector("input").style.backgroundColor =
              "#d5d5d5";
            tr_children[8].querySelector("input").style.backgroundColor =
              "#d5d5d5";
            tr_children[9].querySelector("input").style.backgroundColor =
              "#d5d5d5";
          } else {
            tr_children[6].querySelector("input").disabled = true;

            tr_children[6].querySelector("input").style.backgroundColor =
              "#d5d5d5";
          }
        });
      } else {
        tbody_tr.forEach((tr) => {
          const tr_children = tr.childNodes;
          if (
            tr_children[5].querySelector("span").innerHTML === "Dealer Stock"
          ) {
            tr_children[7].querySelector("input").disabled = true;
            tr_children[8].querySelector("input").disabled = true;
            tr_children[9].querySelector("input").disabled = true;

            tr_children[7].querySelector("input").style.backgroundColor =
              "#d5d5d5";
            tr_children[8].querySelector("input").style.backgroundColor =
              "#d5d5d5";
            tr_children[9].querySelector("input").style.backgroundColor =
              "#d5d5d5";
          } else {
            tr_children[6].querySelector("input").disabled = true;

            tr_children[6].querySelector("input").style.backgroundColor =
              "#d5d5d5";
          }
        });
      }
    });
  };

  return {
    validationChecks: validationChecks,
  };
});
