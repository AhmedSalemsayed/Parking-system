import AdminHeader from "@/components/AdminHeader";
import { useAdminStore } from "@/store/adminStore";
import { render, screen } from "@testing-library/react";
import user from "@testing-library/user-event";

jest.mock("@/store/adminStore", () => ({
  useAdminStore: jest.fn(),
}));

beforeEach(() => {
  (useAdminStore as unknown as jest.Mock).mockImplementation((selector) =>
    selector({
      sidebarOpen: false,
      setSidebarOpen: jest.fn(),
    })
  );
});

describe("adminHeader", () => {
  it("renders the AdminHeader component", () => {
    render(<AdminHeader />);
    expect(screen.getByText("Admin Dashboard")).toBeInTheDocument();
    expect(screen.getByText("Parking Management System")).toBeInTheDocument();
  });
  it("opens sideBar when user clicks hamburger menu", () => {
    const mockSetSidebarOpen = jest.fn();

    (useAdminStore as unknown as jest.Mock).mockImplementation((selector) =>
      selector({
        sidebarOpen: false,
        setSidebarOpen: mockSetSidebarOpen,
      })
    );
    user.setup();
    render(<AdminHeader />);
    const btn = screen.getByRole("button");
    user.click(btn);
    const sideBar = screen.getByRole("complementary", { name: / navigation/i });
    expect(sideBar).toBeInTheDocument();
  });
});
