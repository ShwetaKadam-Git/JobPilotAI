"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Search, Upload, X, Loader2 } from "lucide-react"
import { countries, experienceLevels, remoteOptions, germanLevels } from "@/lib/mock-data"

interface JobFiltersProps {
  onSearch: () => void
  isSearching: boolean
}

export function JobFilters({ onSearch, isSearching }: JobFiltersProps) {
  const [keywords, setKeywords] = useState<string[]>([])
  const [keywordInput, setKeywordInput] = useState("")
  const [salaryRange, setSalaryRange] = useState([40000, 100000])

  const addKeyword = () => {
    if (keywordInput.trim() && !keywords.includes(keywordInput.trim())) {
      setKeywords([...keywords, keywordInput.trim()])
      setKeywordInput("")
    }
  }

  const removeKeyword = (keyword: string) => {
    setKeywords(keywords.filter((k) => k !== keyword))
  }

  return (
    <Card className="h-fit">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Search className="h-5 w-5" />
          Search Filters
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Job Title */}
        <div className="space-y-2">
          <Label htmlFor="job-title">Job Title</Label>
          <Input id="job-title" placeholder="e.g. Frontend Developer" />
        </div>

        {/* Country */}
        <div className="space-y-2">
          <Label>Country</Label>
          <Select defaultValue="germany">
            <SelectTrigger>
              <SelectValue placeholder="Select country" />
            </SelectTrigger>
            <SelectContent>
              {countries.map((country) => (
                <SelectItem key={country.value} value={country.value}>
                  <span className="flex items-center gap-2">
                    <span>{country.flag}</span>
                    {country.label}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* City */}
        <div className="space-y-2">
          <Label htmlFor="city">City (Optional)</Label>
          <Input id="city" placeholder="e.g. Berlin" />
        </div>

        {/* Experience Level */}
        <div className="space-y-2">
          <Label>Experience Level</Label>
          <Select defaultValue="mid">
            <SelectTrigger>
              <SelectValue placeholder="Select level" />
            </SelectTrigger>
            <SelectContent>
              {experienceLevels.map((level) => (
                <SelectItem key={level.value} value={level.value}>
                  {level.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Remote Options */}
        <div className="space-y-2">
          <Label>Work Type</Label>
          <Select defaultValue="hybrid">
            <SelectTrigger>
              <SelectValue placeholder="Select work type" />
            </SelectTrigger>
            <SelectContent>
              {remoteOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Salary Range */}
        <div className="space-y-4">
          <Label>Salary Range (EUR)</Label>
          <Slider
            value={salaryRange}
            onValueChange={setSalaryRange}
            min={20000}
            max={150000}
            step={5000}
          />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>€{salaryRange[0].toLocaleString()}</span>
            <span>€{salaryRange[1].toLocaleString()}</span>
          </div>
        </div>

        {/* German Level */}
        <div className="space-y-2">
          <Label>German Language</Label>
          <Select defaultValue="none">
            <SelectTrigger>
              <SelectValue placeholder="Select level" />
            </SelectTrigger>
            <SelectContent>
              {germanLevels.map((level) => (
                <SelectItem key={level.value} value={level.value}>
                  {level.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Keywords */}
        <div className="space-y-2">
          <Label>Keywords</Label>
          <div className="flex gap-2">
            <Input
              value={keywordInput}
              onChange={(e) => setKeywordInput(e.target.value)}
              placeholder="Add keyword"
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addKeyword())}
            />
            <Button type="button" variant="outline" size="icon" onClick={addKeyword}>
              +
            </Button>
          </div>
          {keywords.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {keywords.map((keyword) => (
                <Badge key={keyword} variant="secondary" className="gap-1">
                  {keyword}
                  <button onClick={() => removeKeyword(keyword)}>
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </div>

        <Separator />

        {/* CV Upload */}
        <div className="space-y-2">
          <Label>Upload CV (PDF)</Label>
          <div className="flex items-center justify-center rounded-lg border border-dashed border-border bg-secondary/20 p-6">
            <div className="text-center">
              <Upload className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                Drag & drop or click to upload
              </p>
            </div>
          </div>
        </div>

        {/* Job URL */}
        <div className="space-y-2">
          <Label htmlFor="job-url">Job Posting URL (Optional)</Label>
          <Textarea
            id="job-url"
            placeholder="Paste a job posting URL to analyze"
            rows={2}
          />
        </div>

        {/* Search Button */}
        <Button onClick={onSearch} disabled={isSearching} className="w-full gap-2">
          {isSearching ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              AI Searching Jobs...
            </>
          ) : (
            <>
              <Search className="h-4 w-4" />
              Find Matching Jobs
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
