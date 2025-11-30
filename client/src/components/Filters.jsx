import { useState, useEffect } from "react";
import { X, SlidersHorizontal, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

const CATEGORIES = ["Men", "Women", "Kids"];
const PRODUCT_TYPES = ["T-shirt", "Hoodie", "Jeans", "Dress", "Jacket", "Shorts", "Sweater"];
const SIZES = ["S", "M", "L", "XL", "XXL"];

export default function Filters({ filters, onFilterChange, onClearFilters }) {
  const [isOpen, setIsOpen] = useState(false);
  const [localFilters, setLocalFilters] = useState(filters);
  const [categoriesOpen, setCategoriesOpen] = useState(true);
  const [typesOpen, setTypesOpen] = useState(true);
  const [sizesOpen, setSizesOpen] = useState(true);
  const [priceOpen, setPriceOpen] = useState(true);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const handleCategoryChange = (category) => {
    const newCategories = localFilters.categories?.includes(category)
      ? localFilters.categories.filter((c) => c !== category)
      : [...(localFilters.categories || []), category];
    updateFilters({ categories: newCategories });
  };

  const handleTypeChange = (type) => {
    const newTypes = localFilters.types?.includes(type)
      ? localFilters.types.filter((t) => t !== type)
      : [...(localFilters.types || []), type];
    updateFilters({ types: newTypes });
  };

  const handleSizeChange = (size) => {
    const newSizes = localFilters.sizes?.includes(size)
      ? localFilters.sizes.filter((s) => s !== size)
      : [...(localFilters.sizes || []), size];
    updateFilters({ sizes: newSizes });
  };

  const handlePriceChange = (field, value) => {
    updateFilters({ [field]: value ? Number(value) : undefined });
  };

  const updateFilters = (updates) => {
    const newFilters = { ...localFilters, ...updates };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (localFilters.categories?.length) count += localFilters.categories.length;
    if (localFilters.types?.length) count += localFilters.types.length;
    if (localFilters.sizes?.length) count += localFilters.sizes.length;
    if (localFilters.minPrice) count += 1;
    if (localFilters.maxPrice) count += 1;
    return count;
  };

  const FilterContent = () => (
    <div className="space-y-6">
      <Collapsible open={categoriesOpen} onOpenChange={setCategoriesOpen}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2">
          <span className="font-medium text-sm">Category</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${
              categoriesOpen ? "rotate-180" : ""
            }`}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-2 space-y-2">
          {CATEGORIES.map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={`category-${category}`}
                checked={localFilters.categories?.includes(category) || false}
                onCheckedChange={() => handleCategoryChange(category)}
                data-testid={`checkbox-category-${category.toLowerCase()}`}
              />
              <Label
                htmlFor={`category-${category}`}
                className="text-sm cursor-pointer"
              >
                {category}
              </Label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>

      <Collapsible open={typesOpen} onOpenChange={setTypesOpen}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2">
          <span className="font-medium text-sm">Product Type</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${
              typesOpen ? "rotate-180" : ""
            }`}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-2 space-y-2">
          {PRODUCT_TYPES.map((type) => (
            <div key={type} className="flex items-center space-x-2">
              <Checkbox
                id={`type-${type}`}
                checked={localFilters.types?.includes(type) || false}
                onCheckedChange={() => handleTypeChange(type)}
                data-testid={`checkbox-type-${type.toLowerCase()}`}
              />
              <Label
                htmlFor={`type-${type}`}
                className="text-sm cursor-pointer"
              >
                {type}
              </Label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>

      <Collapsible open={sizesOpen} onOpenChange={setSizesOpen}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2">
          <span className="font-medium text-sm">Size</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${
              sizesOpen ? "rotate-180" : ""
            }`}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-2">
          <div className="flex flex-wrap gap-2">
            {SIZES.map((size) => (
              <Button
                key={size}
                variant={localFilters.sizes?.includes(size) ? "default" : "outline"}
                size="sm"
                onClick={() => handleSizeChange(size)}
                data-testid={`button-size-${size.toLowerCase()}`}
                className="min-w-[48px]"
              >
                {size}
              </Button>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>

      <Collapsible open={priceOpen} onOpenChange={setPriceOpen}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2">
          <span className="font-medium text-sm">Price Range</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${
              priceOpen ? "rotate-180" : ""
            }`}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-2 space-y-3">
          <div className="flex items-center gap-2">
            <div className="flex-1">
              <Label htmlFor="minPrice" className="text-xs text-muted-foreground">
                Min
              </Label>
              <Input
                id="minPrice"
                type="number"
                placeholder="0"
                value={localFilters.minPrice || ""}
                onChange={(e) => handlePriceChange("minPrice", e.target.value)}
                data-testid="input-min-price"
                className="mt-1"
              />
            </div>
            <span className="text-muted-foreground mt-5">-</span>
            <div className="flex-1">
              <Label htmlFor="maxPrice" className="text-xs text-muted-foreground">
                Max
              </Label>
              <Input
                id="maxPrice"
                type="number"
                placeholder="10000"
                value={localFilters.maxPrice || ""}
                onChange={(e) => handlePriceChange("maxPrice", e.target.value)}
                data-testid="input-max-price"
                className="mt-1"
              />
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>

      <Button
        variant="outline"
        className="w-full"
        onClick={onClearFilters}
        data-testid="button-clear-filters"
      >
        <X className="mr-2 h-4 w-4" />
        Clear All Filters
      </Button>
    </div>
  );

  return (
    <>
      <div className="hidden lg:block">
        <div className="sticky top-20">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Filters</h2>
            {getActiveFilterCount() > 0 && (
              <Badge variant="secondary">{getActiveFilterCount()}</Badge>
            )}
          </div>
          <FilterContent />
        </div>
      </div>

      <div className="lg:hidden">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" className="gap-2" data-testid="button-open-filters">
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              {getActiveFilterCount() > 0 && (
                <Badge variant="secondary" className="ml-1">
                  {getActiveFilterCount()}
                </Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <FilterContent />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
