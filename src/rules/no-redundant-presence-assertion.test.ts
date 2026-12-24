import checkRule from '../../test-support/check-rule';

checkRule('no-redundant-presence-assertion', [
  ['getByText("Done");', []],
  ['expect(queryByText("Done")).not.toBeNull();', []],
  ['expect(screen.getByRole("button")).toBeDisabled();', []],
  ['expect(getByText("Done")).not.toBeTruthy();', []],
  ['expect(getByText("Done")).toBeTruthy();', ['redundant']],
  ['expect(screen.getByRole("button")).not.toBeNull();', ['redundant']],
  ['expect(getAllByTestId("item")).toBeDefined();', ['redundant']],
]);
